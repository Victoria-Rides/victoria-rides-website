import HeroCrossfade from '../components/home/HeroCrossfade';
import DualAppShowcase from '../components/home/DualAppShowcase';
import HowItWorks from '../components/home/HowItWorks';
import SafetyHighlight from '../components/home/SafetyHighlight';
import AppDownloadCTA from '../components/home/AppDownloadCTA';

export default function Home({
  vehicleCategories,
  supportInfo,
  onOpenDownload,
}) {
  return (
    <>
      <HeroCrossfade onOpenDownload={onOpenDownload} />
      <DualAppShowcase
        vehicleCategories={vehicleCategories}
        onOpenDownload={onOpenDownload}
      />
      <HowItWorks />
      <SafetyHighlight supportInfo={supportInfo} />
      <AppDownloadCTA onOpenDownload={onOpenDownload} />
    </>
  );
}
