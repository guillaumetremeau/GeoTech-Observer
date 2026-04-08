import { DashboardHeader } from '@/features/infrastructure/components/DashboardHeader';
import { EngineOfflineBanner } from '@/features/infrastructure/components/EngineOfflineBanner';
import { EngineStatusPanel } from '@/features/infrastructure/components/EngineStatusPanel';
import { InfrastructureSection } from '@/features/infrastructure/components/InfrastructureSection';
import { MapView } from '@/features/infrastructure/components/MapView';
import { useDashboardData } from '@/features/infrastructure/hooks/useDashboardData';
import './App.css';

export default function App() {
  const { status, infra, engineUnreachable } = useDashboardData();

  return (
    <div className="geo-app">
      <div className="geo-app__inner">
        <DashboardHeader />
        <EngineStatusPanel
          engineUnreachable={engineUnreachable}
          detailMessage={status?.message ?? null}
        />
        <section className="geo-section" aria-labelledby="map-heading">
          <h2 id="map-heading" className="geo-section__title">
            Vue cartographique
          </h2>
          <MapView />
        </section>
        <InfrastructureSection infra={infra} />
        <EngineOfflineBanner show={engineUnreachable} />
      </div>
    </div>
  );
}
