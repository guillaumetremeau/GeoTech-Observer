import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import maplibregl, { type StyleSpecification } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const DEFAULT_LONGITUDE = 10;
const DEFAULT_LATITUDE = 30;
const DEFAULT_ZOOM = 1.5;

const DEFAULT_MAP_STYLE = 'https://demotiles.maplibre.org/style.json';

export type MapViewInitialViewState = {
  longitude?: number;
  latitude?: number;
  zoom?: number;
};

/** Référence vers l’instance MapLibre (sources / couches via l’API native). */
export type MapViewHandle = {
  getMap: () => maplibregl.Map | null;
};

export type MapViewProps = {
  className?: string;
  initialViewState?: MapViewInitialViewState;
  mapStyle?: string | StyleSpecification;
};

export const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapView(
  { className, initialViewState, mapStyle = DEFAULT_MAP_STYLE },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);

  useImperativeHandle(ref, () => ({
    getMap: () => mapInstanceRef.current,
  }));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const longitude = initialViewState?.longitude ?? DEFAULT_LONGITUDE;
    const latitude = initialViewState?.latitude ?? DEFAULT_LATITUDE;
    const zoom = initialViewState?.zoom ?? DEFAULT_ZOOM;

    const map = new maplibregl.Map({
      container,
      style: mapStyle,
      center: [longitude, latitude],
      zoom,
    });

    map.addControl(new maplibregl.NavigationControl(), 'top-right');
    map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [mapStyle]); // eslint-disable-line react-hooks/exhaustive-deps -- initialViewState lu au montage uniquement

  return (
    <div
      className={['geo-map', className].filter(Boolean).join(' ')}
      role="region"
      aria-label="Carte interactive"
    >
      <div ref={containerRef} className="geo-map__canvas" />
    </div>
  );
});
