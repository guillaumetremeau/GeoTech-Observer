import { DashboardHeader } from '@/features/infrastructure/components/DashboardHeader';
import { EngineOfflineBanner } from '@/features/infrastructure/components/EngineOfflineBanner';
import { EngineStatusPanel } from '@/features/infrastructure/components/EngineStatusPanel';
import { InfrastructureSection } from '@/features/infrastructure/components/InfrastructureSection';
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
        <InfrastructureSection infra={infra} />
        <EngineOfflineBanner show={engineUnreachable} />
      </div>
    </div>
  );
}
