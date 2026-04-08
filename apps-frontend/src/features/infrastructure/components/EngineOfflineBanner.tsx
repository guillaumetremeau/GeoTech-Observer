export interface EngineOfflineBannerProps {
  show: boolean;
}

export function EngineOfflineBanner({ show }: EngineOfflineBannerProps) {
  if (!show) return null;

  return (
    <p className="geo-error-banner" role="alert">
      Erreur critique : le moteur Python ne répond pas. Vérifiez que l&apos;API est lancée
      (URL par défaut http://localhost:8000, surcharge possible via VITE_API_URL au build).
    </p>
  );
}
