import type { Cable } from '../types';

export const cableStatusBadgeClass: Record<Cable['status'], string> = {
  active: 'geo-badge geo-badge--active',
  maintenance: 'geo-badge geo-badge--maintenance',
  deploying: 'geo-badge geo-badge--deploying',
};

export const cableStatusLabel: Record<Cable['status'], string> = {
  active: 'Active',
  maintenance: 'Maintenance',
  deploying: 'Deploying',
};
