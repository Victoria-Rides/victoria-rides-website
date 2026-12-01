import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppDownloadModal from './components/common/AppDownloadModal';
import Layout from './components/layout/Layout';
import DeleteAccount from './pages/DeleteAccount';
import Drivers from './pages/Drivers';
import Home from './pages/Home';
import LegalCenter from './pages/LegalCenter';
import Riders from './pages/Riders';
import Safety from './pages/Safety';
import Support from './pages/Support';
import {
  FALLBACK_SUPPORT_DIRECTORY,
  FALLBACK_VEHICLE_CATEGORIES,
  fetchSupportInfo,
  fetchVehicleCategories,
} from './services/supportApi';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [supportInfo, setSupportInfo] = useState(FALLBACK_SUPPORT_DIRECTORY);
  const [loadingSupport, setLoadingSupport] = useState(true);
  const [vehicleCategories, setVehicleCategories] = useState(
    FALLBACK_VEHICLE_CATEGORIES
  );

  const [downloadModal, setDownloadModal] = useState({
    open: false,
    app: 'rider',
  });

  useEffect(() => {
    let mounted = true;
    fetchSupportInfo()
      .then((info) => {
        if (mounted) setSupportInfo(info);
      })
      .finally(() => {
        if (mounted) setLoadingSupport(false);
      });

    fetchVehicleCategories().then(({ categories }) => {
      if (mounted) setVehicleCategories(categories);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const openDownload = (appType = 'rider') => {
    setDownloadModal({ open: true, app: appType });
  };

  const closeDownload = () => {
    setDownloadModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <Layout supportInfo={supportInfo} onOpenDownload={openDownload}>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                vehicleCategories={vehicleCategories}
                supportInfo={supportInfo}
                onOpenDownload={openDownload}
              />
            }
          />
          <Route
            path="/riders"
            element={
              <Riders
                vehicleCategories={vehicleCategories}
                onOpenDownload={openDownload}
              />
            }
          />
          <Route
            path="/drivers"
            element={
              <Drivers
                vehicleCategories={vehicleCategories}
                onOpenDownload={openDownload}
              />
            }
          />
          <Route
            path="/safety"
            element={<Safety supportInfo={supportInfo} />}
          />
          <Route
            path="/support"
            element={
              <Support
                supportInfo={supportInfo}
                loadingSupport={loadingSupport}
              />
            }
          />
          <Route
            path="/legal"
            element={<LegalCenter supportInfo={supportInfo} />}
          />
          <Route
            path="/legal/:slug"
            element={<LegalCenter supportInfo={supportInfo} />}
          />
          <Route
            path="/delete-account"
            element={<DeleteAccount supportInfo={supportInfo} />}
          />

          {/* Helpful shortcut aliases referenced by mobile apps */}
          <Route
            path="/privacy"
            element={<Navigate to="/legal/privacy-policy" replace />}
          />
          <Route
            path="/terms"
            element={<Navigate to="/legal/rider-terms" replace />}
          />
          <Route
            path="/cookies"
            element={<Navigate to="/legal/cookie-policy" replace />}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>

      <AppDownloadModal
        isOpen={downloadModal.open}
        onClose={closeDownload}
        initialApp={downloadModal.app}
      />
    </BrowserRouter>
  );
}
