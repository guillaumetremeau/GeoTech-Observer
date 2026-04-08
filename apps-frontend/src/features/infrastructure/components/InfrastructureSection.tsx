import type { InfraData } from '../types';
import { CableCard } from './CableCard';

export interface InfrastructureSectionProps {
  infra: InfraData | null;
}

export function InfrastructureSection({ infra }: InfrastructureSectionProps) {
  return (
    <section className="geo-section" aria-labelledby="infra-heading">
      <h2 id="infra-heading" className="geo-section__title">
        {infra?.category ?? 'Infrastructures'}
        {infra?.focus_city != null && (
          <>
            {' '}
            — <span className="geo-section__title-accent">{infra.focus_city}</span>
          </>
        )}
      </h2>

      <div className="geo-grid">
        {infra?.items.map((cable) => (
          <CableCard key={cable.id} cable={cable} />
        ))}
      </div>
    </section>
  );
}
