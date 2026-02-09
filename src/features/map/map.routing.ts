import type { Map } from "maplibre-gl";
import type { FeatureCollection } from "../../shared/types/geojson";
import type { RouteWaypoint } from "./map.types";
import { upsertGeoJsonSource } from "./map.sources";

const ROUTE_SOURCE = "route:source";
const ROUTE_LAYER = "route:line";

const WPS_SOURCE = "route:wps";
const WPS_LAYER = "route:wps:points";

export function drawRouteOnMap(map: Map, fc: FeatureCollection) {
  upsertGeoJsonSource(map, ROUTE_SOURCE, fc);

  if (!map.getLayer(ROUTE_LAYER)) {
    map.addLayer({
      id: ROUTE_LAYER,
      type: "line",
      source: ROUTE_SOURCE,
      paint: {
        "line-width": 5,
        "line-color": "#ef4444",
        "line-opacity": 0.9,
      },
    });
  }
}

export function setWaypointsOnMap(map: Map, wps: RouteWaypoint[]) {
  const fc: FeatureCollection = {
    type: "FeatureCollection",
    features: wps.map((w, i) => ({
      type: "Feature",
      id: w.id,
      properties: { label: w.label ?? `WP ${i + 1}`, idx: i },
      geometry: { type: "Point", coordinates: w.coord },
    })),
  };

  upsertGeoJsonSource(map, WPS_SOURCE, fc);

  if (!map.getLayer(WPS_LAYER)) {
    map.addLayer({
      id: WPS_LAYER,
      type: "circle",
      source: WPS_SOURCE,
      paint: {
        "circle-radius": 7,
        "circle-color": "#111827",
        "circle-stroke-width": 2,
        "circle-stroke-color": "#ffffff",
      },
    });
  }
}

export function clearRoute(map: Map) {
  if (map.getLayer(ROUTE_LAYER)) map.removeLayer(ROUTE_LAYER);
  if (map.getSource(ROUTE_SOURCE)) map.removeSource(ROUTE_SOURCE);

  if (map.getLayer(WPS_LAYER)) map.removeLayer(WPS_LAYER);
  if (map.getSource(WPS_SOURCE)) map.removeSource(WPS_SOURCE);
}
