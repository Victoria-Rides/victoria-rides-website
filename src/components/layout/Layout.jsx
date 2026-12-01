import { useSearchParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Global layout wrapper supporting `?embed=true` so pages (especially the
 * Legal Center and Support portal) render cleanly inside Flutter in-app WebViews
 * without double chrome.
 */
export default function Layout({ children, supportInfo, onOpenDownload }) {
  const [searchParams] = useSearchParams();
  const isEmbedded = searchParams.get('embed') === 'true';

  if (isEmbedded) {
    return (
      <div className="min-h-screen bg-[#FBF9F8] text-[#1B1C1C]">
        <main>{children}</main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F8] text-[#1B1C1C]">
      <Navbar onOpenDownload={onOpenDownload} />
      <main className="flex-1">{children}</main>
      <Footer supportInfo={supportInfo} onOpenDownload={onOpenDownload} />
    </div>
  );
}
