export interface EngineStatusPanelProps {
  engineUnreachable: boolean;
  detailMessage: string | null;
}

export function EngineStatusPanel({
  engineUnreachable,
  detailMessage,
}: EngineStatusPanelProps) {
  return (
    <div className="geo-status" role="status">
      <span
        className={
          engineUnreachable
            ? 'geo-status__pill geo-status__pill--err'
            : 'geo-status__pill geo-status__pill--ok'
        }
      >
        <span className="geo-status__dot" aria-hidden />
        Engine {engineUnreachable ? 'Offline' : 'Online'}
      </span>
      {detailMessage != null && detailMessage.length > 0 && (
        <span className="geo-status__message">{detailMessage}</span>
      )}
    </div>
  );
}
