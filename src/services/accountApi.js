/**
 * @fileoverview Account authentication & permanent deletion API client
 * wired directly to the Koyeb Victoria Ride OpenAPI endpoints:
 * - POST   /api/v1/auth/login
 * - POST   /api/v1/auth/2fa/verify-login
 * - GET    /api/v1/auth/me
 * - POST   /api/v1/auth/forgot-password
 * - DELETE /api/v1/users/me (alias: DELETE /api/v1/users/account)
 */

import { API_BASE_URL } from './supportApi.js';

export const ACCOUNT_DELETION_REASONS = [
  'I no longer use Victoria Rides',
  'Found an alternative ride app',
  'Fares are too high',
  'Privacy or security concerns',
  'Poor experience with the app',
  'Other',
];

function unwrapPayload(raw) {
  if (raw && typeof raw === 'object' && raw.data && typeof raw.data === 'object') {
    return raw.data;
  }
  return raw;
}

function extractChallengeToken(payload) {
  if (!payload || typeof payload !== 'object') return null;
  const challenge =
    payload.twoFactorChallengeToken ||
    payload.challengeToken ||
    payload.tempToken;
  if (typeof challenge !== 'string' || !challenge) return null;

  const hasSessionTokens = Boolean(
    payload.token || payload.accessToken || payload.tokens?.accessToken
  );
  const requires2fa =
    payload.requiresTwoFactor === true ||
    payload.twoFactorRequired === true ||
    !hasSessionTokens;

  return requires2fa ? challenge : null;
}

function extractSession(raw) {
  const payload = unwrapPayload(raw);
  const accessToken =
    payload?.token ||
    payload?.tokens?.accessToken ||
    payload?.accessToken ||
    raw?.token ||
    raw?.accessToken ||
    null;

  const user =
    (payload?.user && typeof payload.user === 'object' && payload.user) ||
    (raw?.user && typeof raw.user === 'object' && raw.user) ||
    null;

  return { accessToken, user };
}

async function parseErrorMessage(response, fallbackMessage) {
  try {
    const body = await response.json();
    if (body?.message) return String(body.message);
    if (body?.error) return String(body.error);
  } catch {
    // Ignore non-JSON error payloads.
  }
  return fallbackMessage;
}

/**
 * Authenticates an existing Rider or Driver via `POST /api/v1/auth/login`.
 * Returns either `{ requiresTwoFactor: true, challengeToken, challengeUser }`
 * or `{ requiresTwoFactor: false, accessToken, user }`.
 */
export async function loginForDeletion({ email, password }) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, `Sign in failed (${res.status})`)
    );
  }

  const raw = await res.json();
  const payload = unwrapPayload(raw);
  const challengeToken = extractChallengeToken(payload);
  if (challengeToken) {
    return {
      requiresTwoFactor: true,
      challengeToken,
      challengeUser: payload?.user || null,
      accessToken: null,
      user: null,
    };
  }

  const { accessToken, user } = extractSession(raw);
  if (!accessToken) {
    throw new Error('Authentication did not return an active session token.');
  }

  return {
    requiresTwoFactor: false,
    challengeToken: null,
    accessToken,
    user,
  };
}

/**
 * Completes a TOTP / recovery-code 2FA login challenge via
 * `POST /api/v1/auth/2fa/verify-login`.
 */
export async function verifyTwoFactorForDeletion({ challengeToken, code }) {
  const res = await fetch(`${API_BASE_URL}/auth/2fa/verify-login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      challengeToken,
      code: code.trim(),
    }),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, `2FA verification failed (${res.status})`)
    );
  }

  const raw = await res.json();
  const { accessToken, user } = extractSession(raw);
  if (!accessToken) {
    throw new Error('2FA verification did not return an active session token.');
  }
  return { accessToken, user };
}

/**
 * Fetches current authenticated user claims via `GET /api/v1/auth/me`.
 */
export async function fetchAuthenticatedUser(accessToken) {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, `Could not load user profile (${res.status})`)
    );
  }

  const raw = await res.json();
  return raw?.user || unwrapPayload(raw) || raw;
}

/**
 * Sends a password recovery email via `POST /api/v1/auth/forgot-password` for
 * users who need to set/recover a password before verifying deletion.
 */
export async function sendPasswordResetForDeletion(email) {
  const res = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ email: email.trim() }),
  });

  if (!res.ok) {
    throw new Error(
      await parseErrorMessage(res, `Could not send reset email (${res.status})`)
    );
  }

  return res.json();
}

/**
 * Permanently deletes the authenticated user account and cascades all related
 * records via `DELETE /api/v1/users/me` (or fallback `DELETE /api/v1/users/account`).
 */
export async function executeAccountDeletion({ accessToken, reason, feedback }) {
  const trimmedReason = reason?.trim() || '';
  if (!trimmedReason) {
    throw new Error('Please select a reason before deleting your account.');
  }
  if (!accessToken) {
    throw new Error('Your verification session is missing. Please sign in again.');
  }

  const trimmedFeedback = feedback?.trim() || '';
  const body = {
    reason: trimmedReason,
    ...(trimmedFeedback ? { feedback: trimmedFeedback } : {}),
  };

  let lastError = null;
  for (const endpoint of [`${API_BASE_URL}/users/me`, `${API_BASE_URL}/users/account`]) {
    const res = await fetch(endpoint, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      try {
        return await res.json();
      } catch {
        return {
          success: true,
          message: 'User account and all related data deleted successfully',
        };
      }
    }

    const msg = await parseErrorMessage(
      res,
      `Account deletion failed (${res.status})`
    );
    lastError = new Error(msg);
    if (res.status !== 404) {
      throw lastError;
    }
  }

  throw lastError || new Error('Account deletion failed.');
}
