import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import maplibregl, { type StyleSpecification } from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useGeoData } from '../hooks/useGeoData';
import type { StrategicPoints } from '../types';

const DEFAULT_LONGITUDE = 10;
const DEFAULT_LATITUDE = 30;
const DEFAULT_ZOOM = 1.5;

const DEFAULT_MAP_STYLE = 'https://tiles.stadiamaps.com/styles/alidade_smooth_dark.json?api_key=TA_CLE';

const STRATEGIC_POINTS_SOURCE_ID = 'strategic-points';
const STRATEGIC_POINTS_LAYER_ID = 'strategic-points-circle';

function strategicPointsToFeatureCollection(sp: StrategicPoints): FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: sp.features.map((f) => ({
      type: 'Feature' as const,
      properties: f.properties,
      geometry: f.geometry as Point,
    })),
  };
}

function applyStrategicPointsLayer(map: maplibregl.Map, geojson: FeatureCollection) {
  const source = map.getSource(STRATEGIC_POINTS_SOURCE_ID) as maplibregl.GeoJSONSource | undefined;
  if (source) {
    source.setData(geojson);
    return;
  }
  map.addSource(STRATEGIC_POINTS_SOURCE_ID, { type: 'geojson', data: geojson });
  map.addLayer({
    id: STRATEGIC_POINTS_LAYER_ID,
    type: 'circle',
    source: STRATEGIC_POINTS_SOURCE_ID,
    paint: {
      'circle-radius': 8,
      'circle-color': '#ff5500',
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff',
    },
  });
}

function fitMapToPointFeatures(map: maplibregl.Map, geojson: FeatureCollection) {
  const bounds = new maplibregl.LngLatBounds();
  for (const f of geojson.features) {
    if (f.geometry?.type === 'Point' && Array.isArray(f.geometry.coordinates)) {
      const [lng, lat] = f.geometry.coordinates;
      bounds.extend([lng, lat]);
    }
  }
  if (!bounds.isEmpty()) {
    map.fitBounds(bounds, { padding: 48, maxZoom: 8, duration: 0 });
  }
}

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
  const dataRef = useRef<StrategicPoints | null>(null);
  const didFitToPointsRef = useRef(false);
  const { data } = useGeoData();

  dataRef.current = data;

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

    const onStyleLoad = () => {
      const current = dataRef.current;
      if (!current?.features?.length) return;
      const fc = strategicPointsToFeatureCollection(current);
      applyStrategicPointsLayer(map, fc);
      if (!didFitToPointsRef.current) {
        fitMapToPointFeatures(map, fc);
        didFitToPointsRef.current = true;
      }
    };

    if (map.isStyleLoaded()) {
      onStyleLoad();
    } else {
      map.once('load', onStyleLoad);
    }

    return () => {
      map.off('load', onStyleLoad);
      map.remove();
      mapInstanceRef.current = null;
      didFitToPointsRef.current = false;
    };
  }, [mapStyle]); // eslint-disable-line react-hooks/exhaustive-deps -- initialViewState lu au montage uniquement

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !data?.features?.length) return;

    const fc = strategicPointsToFeatureCollection(data);
    const run = () => {
      applyStrategicPointsLayer(map, fc);
      if (!didFitToPointsRef.current) {
        fitMapToPointFeatures(map, fc);
        didFitToPointsRef.current = true;
      }
    };

    if (map.isStyleLoaded()) {
      run();
    } else {
      map.once('load', run);
      return () => {
        map.off('load', run);
      };
    }
  }, [data]);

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
