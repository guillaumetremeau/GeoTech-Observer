import type { Cable } from '../types';
import { cableStatusBadgeClass, cableStatusLabel } from './cable-status';

export interface CableCardProps {
  cable: Cable;
}

export function CableCard({ cable }: CableCardProps) {
  return (
    <article className="geo-card">
      <div className="geo-card__head">
        <h3 className="geo-card__name">{cable.name}</h3>
        <span className={cableStatusBadgeClass[cable.status]}>
          {cable.status !== 'maintenance' && (
            <span className="geo-badge__dot" aria-hidden />
          )}
          {cableStatusLabel[cable.status]}
        </span>
      </div>
      <p className="geo-card__meta">Longueur : {cable.length}</p>
      <div>
        <p className="geo-card__tags-label">Points d&apos;atterrissement</p>
        <div className="geo-chips">
          {cable.landing_points.map((point) => (
            <span key={point} className="geo-chip">
              {point}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
