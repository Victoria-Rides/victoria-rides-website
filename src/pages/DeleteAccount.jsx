import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ACCOUNT_DELETION_REASONS,
  executeAccountDeletion,
  fetchAuthenticatedUser,
  loginForDeletion,
  sendPasswordResetForDeletion,
  verifyTwoFactorForDeletion,
} from '../services/accountApi';

const CASCADE_ITEMS = [
  'Profile details, email, phone number & saved places',
  'Ride history, active trip logs, chat messages & ratings',
  'Wallet balance ledger & Paystack settlement links (subject to statutory audit requirements)',
  'Driver Partner KYC documents, NIN/License files, vehicle photos & payouts',
  'Push notification tokens (FCM) & active session credentials',
];

export default function DeleteAccount({ supportInfo }) {
  // Flow step: 'login' | 'twoFactor' | 'confirmDelete' | 'deleted'
  const [step, setStep] = useState('login');

  // Step 1: Login credentials
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Step 1b: Optional 2FA challenge
  const [challengeToken, setChallengeToken] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');

  // Optional password reset helper
  const [showResetBox, setShowResetBox] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  // Step 2: Authenticated session (kept in React memory only, never persisted)
  const [accessToken, setAccessToken] = useState('');
  const [accountUser, setAccountUser] = useState(null);
  const [selectedReason, setSelectedReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [feedback, setFeedback] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);

  // Status
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [deletionResponse, setDeletionResponse] = useState(null);

  const completeSignIn = async (token, initialUser) => {
    let resolvedUser = initialUser;
    try {
      const me = await fetchAuthenticatedUser(token);
      if (me) resolvedUser = { ...(initialUser || {}), ...me };
    } catch {
      // Login payload already includes user info if /auth/me only returns minimal claims.
    }
    setAccessToken(token);
    setAccountUser(resolvedUser);
    setErrorMsg('');
    setStep('confirmDelete');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email.trim() || !password) {
      setErrorMsg('Enter both your registered email address and password.');
      return;
    }

    setBusy(true);
    try {
      const res = await loginForDeletion({ email, password });
      setPassword('');
      if (res.requiresTwoFactor) {
        setChallengeToken(res.challengeToken);
        setAccountUser(res.challengeUser);
        setStep('twoFactor');
      } else {
        await completeSignIn(res.accessToken, res.user);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to verify credentials.');
    } finally {
      setBusy(false);
    }
  };

  const handleVerifyTwoFactor = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (twoFactorCode.trim().length < 6) {
      setErrorMsg('Enter your 6-digit authenticator code or recovery code.');
      return;
    }

    setBusy(true);
    try {
      const res = await verifyTwoFactorForDeletion({
        challengeToken,
        code: twoFactorCode,
      });
      await completeSignIn(res.accessToken, res.user);
    } catch (err) {
      setErrorMsg(err?.message || 'Invalid or expired two-factor code.');
    } finally {
      setBusy(false);
    }
  };

  const handleSendReset = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setResetMessage('');
    const target = (resetEmail || email).trim();
    if (!target) {
      setErrorMsg('Enter your email address to receive a reset code.');
      return;
    }
    setBusy(true);
    try {
      await sendPasswordResetForDeletion(target);
      setResetMessage(
        `Password reset instructions sent to ${target}. Set a new password in the mobile app, then return here to sign in.`
      );
    } catch (err) {
      setErrorMsg(err?.message || 'Could not send reset instructions.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const effectiveReason =
      selectedReason === 'Other' ? customReason.trim() : selectedReason;

    if (!effectiveReason) {
      setErrorMsg('Please select or enter a reason for deleting your account.');
      return;
    }
    if (!acknowledged) {
      setErrorMsg(
        'Please confirm that you understand this deletion is permanent.'
      );
      return;
    }

    setBusy(true);
    try {
      const result = await executeAccountDeletion({
        accessToken,
        reason: effectiveReason,
        feedback,
      });
      // Immediately scrub sensitive session state from memory.
      setAccessToken('');
      setDeletionResponse(result);
      setStep('deleted');
    } catch (err) {
      setErrorMsg(err?.message || 'Account deletion failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleCancelSession = () => {
    setAccessToken('');
    setAccountUser(null);
    setChallengeToken('');
    setTwoFactorCode('');
    setSelectedReason('');
    setCustomReason('');
    setFeedback('');
    setAcknowledged(false);
    setErrorMsg('');
    setStep('login');
  };

  return (
    <div className="bg-[#FBF9F8] min-h-screen">
      {/* Banner */}
      <section className="bg-slate-950 text-white py-12 sm:py-16 border-b border-red-500/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-500/15 border border-red-400/30 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-red-300">
              <Trash2 className="h-3.5 w-3.5" />
              Account &amp; Data Deletion Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Delete Your Victoria Rides Account
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Connected directly to{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs font-mono text-[#8CFA92]">
                DELETE /api/v1/users/me
              </code>
              . Applies to both <strong>VT Rides (Rider)</strong> and{' '}
              <strong>Victoria Rides Driver</strong> accounts.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Interactive Authenticated Deletion Flow */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-slate-200 shadow-soft-card">
            {errorMsg && (
              <div
                role="alert"
                className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-700"
              >
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: SIGN IN */}
            {step === 'login' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
                    Step 1 of 2 • Identity Verification
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                    Sign in to verify your account
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    To protect against unauthorized deletion, authenticate with
                    the email and password linked to your Victoria Rides
                    account.
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label
                      htmlFor="delete-email"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Registered Email Address
                    </label>
                    <input
                      id="delete-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-4 py-3 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="delete-password"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="delete-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-4 py-3 pr-11 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-[#002106] disabled:opacity-60 transition-colors"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Verifying Account…
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 text-[#8CFA92]" />
                        Continue to Deletion Review
                      </>
                    )}
                  </button>
                </form>

                {/* Forgot Password / Social Auth helper */}
                <div className="pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetBox((prev) => !prev);
                      setResetMessage('');
                    }}
                    className="text-xs font-bold text-[#006B23] hover:underline"
                  >
                    {showResetBox
                      ? 'Hide password recovery'
                      : 'Forgot password or signed up with Google?'}
                  </button>

                  {showResetBox && (
                    <div className="mt-4 rounded-2xl bg-[#FBF9F8] p-4 border border-slate-200 space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Send a password reset code to set a password for web
                        verification, or delete directly inside the app via{' '}
                        <strong>Profile → Settings → Delete Account</strong>.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="email"
                          value={resetEmail || email}
                          onChange={(e) => setResetEmail(e.target.value)}
                          placeholder="Registered email address"
                          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#019934] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleSendReset}
                          disabled={busy}
                          className="rounded-xl bg-[#006B23] px-4 py-2 text-xs font-bold text-white hover:bg-[#019934] disabled:opacity-60"
                        >
                          Send Reset Email
                        </button>
                      </div>
                      {resetMessage && (
                        <p className="text-xs font-semibold text-[#006B23]">
                          {resetMessage}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 1B: 2FA CHALLENGE */}
            {step === 'twoFactor' && (
              <div className="space-y-6">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
                    Step 1B • Two-Factor Verification
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                    Enter your 2FA authenticator code
                  </h2>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Two-factor authentication is enabled on this account. Enter
                    your 6-digit TOTP code or a one-time recovery code to
                    proceed.
                  </p>
                </div>

                <form onSubmit={handleVerifyTwoFactor} className="space-y-4">
                  <div>
                    <label
                      htmlFor="delete-2fa"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      6-Digit Authenticator Code or Recovery Code
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        id="delete-2fa"
                        type="text"
                        required
                        value={twoFactorCode}
                        onChange={(e) => setTwoFactorCode(e.target.value)}
                        placeholder="123456 or XXXX-XXXX"
                        className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] pl-10 pr-4 py-3 text-sm font-mono text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleCancelSession}
                      className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-extrabold text-white hover:bg-[#002106] disabled:opacity-60"
                    >
                      {busy ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Verifying Code…
                        </>
                      ) : (
                        <>
                          Verify &amp; Continue
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* STEP 2: REASON SELECTION & PERMANENT DELETION */}
            {step === 'confirmDelete' && (
              <form onSubmit={handleDeleteAccount} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#019934]/10 border border-[#019934]/25 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#006B23] text-white flex items-center justify-center">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#006B23]">
                        Verified Account ({accountUser?.role || 'USER'})
                      </div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {[accountUser?.firstName, accountUser?.lastName]
                          .filter(Boolean)
                          .join(' ') || accountUser?.email || email}
                      </div>
                      <div className="text-xs text-slate-600">
                        {accountUser?.email || email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelSession}
                    className="self-start sm:self-center text-xs font-bold text-slate-600 hover:text-slate-900 underline"
                  >
                    Switch Account
                  </button>
                </div>

                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                    Step 2 of 2 • Final Confirmation
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                    Why are you leaving Victoria Rides? *
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Selecting a departure reason is required by the backend
                    audit log before permanent account deletion.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {ACCOUNT_DELETION_REASONS.map((reason) => {
                    const checked = selectedReason === reason;
                    return (
                      <label
                        key={reason}
                        className={`flex items-center gap-3 rounded-2xl border p-3.5 cursor-pointer transition-colors ${
                          checked
                            ? 'border-red-500 bg-red-50/50'
                            : 'border-slate-200 bg-[#FBF9F8] hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="deletionReason"
                          value={reason}
                          checked={checked}
                          onChange={() => setSelectedReason(reason)}
                          className="h-4 w-4 accent-red-600"
                        />
                        <span className="text-sm font-semibold text-slate-900">
                          {reason}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {selectedReason === 'Other' && (
                  <div>
                    <label
                      htmlFor="custom-reason"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Specify your reason *
                    </label>
                    <input
                      id="custom-reason"
                      type="text"
                      required
                      value={customReason}
                      onChange={(e) => setCustomReason(e.target.value)}
                      placeholder="Tell us why you are deleting your account"
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-red-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="deletion-feedback"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Optional Feedback or Suggestions
                  </label>
                  <textarea
                    id="deletion-feedback"
                    rows={3}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Share any feedback to help us improve Victoria Rides..."
                    className="w-full rounded-xl border border-slate-200 bg-[#FBF9F8] px-4 py-3 text-sm text-slate-900 focus:border-[#019934] focus:bg-white focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-red-600 shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-medium text-red-900 leading-relaxed">
                    I understand this permanently deletes my Victoria Rides
                    account, ride/KYC records, and access tokens. This action
                    cannot be undone.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-4 text-sm font-extrabold text-white hover:bg-red-700 disabled:opacity-60 transition-colors"
                >
                  {busy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Deleting Account Permanently…
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4" />
                      Delete My Account Permanently
                    </>
                  )}
                </button>
              </form>
            )}

            {/* STEP 3: SUCCESS CONFIRMATION */}
            {step === 'deleted' && (
              <div className="py-6 text-center space-y-5">
                <div className="mx-auto h-16 w-16 rounded-full bg-[#019934]/15 text-[#019934] flex items-center justify-center">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Account Permanently Deleted
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {deletionResponse?.message ||
                      'Your Victoria Rides account and all associated personal data have been permanently deleted.'}
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <Link
                    to="/"
                    className="rounded-xl bg-[#006B23] px-6 py-3 text-sm font-bold text-white hover:bg-[#019934] transition-colors"
                  >
                    Return to Home
                  </Link>
                  <Link
                    to="/support"
                    className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Contact Support
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right 5 Cols: Cascade Disclosure & Alternatives */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white p-6 sm:p-7 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-extrabold text-red-700">
                <ShieldAlert className="h-5 w-5" />
                <span>What Happens When You Delete</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Confirming deletion triggers a cascading erasure across our
                platform databases:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {CASCADE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 leading-relaxed">
                <strong>Note:</strong> If you currently have an active ride or
                pending payment settlement (`400 Bad Request`), finish or settle
                the trip before deleting your account.
              </div>
            </div>

            <div className="rounded-3xl bg-[#002106] text-white p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#8CFA92]">
                <Smartphone className="h-4 w-4" />
                In-App &amp; Support Options
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                You can also delete your account directly from your phone inside{' '}
                <strong>Profile → Settings → Delete Account</strong> in both VT
                Rides &amp; Victoria Rides Driver.
              </p>
              <div className="pt-1 flex flex-col gap-2">
                <a
                  href={`mailto:${supportInfo.supportEmail}?subject=${encodeURIComponent(
                    'Account Deletion Assistance Request'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#8CFA92]" />
                  Email {supportInfo.supportEmail} for Manual Help
                </a>
                <Link
                  to="/legal/privacy-policy"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#8CFA92] hover:underline pt-1"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Read Full Privacy Policy
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
