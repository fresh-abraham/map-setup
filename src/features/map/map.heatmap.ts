import type { Map } from "maplibre-gl";
import type { FeatureCollection, LineString, Position } from "../../shared/types/geojson";
import { upsertGeoJsonSource } from "./map.sources";

const HEAT_SOURCE = "heat:source";
const HEAT_LAYER = "heat:layer";

export function showHeatmap(map: Map, pointsFc: FeatureCollection) {
  upsertGeoJsonSource(map, HEAT_SOURCE, pointsFc);

  if (!map.getLayer(HEAT_LAYER)) {
    map.addLayer({
      id: HEAT_LAYER,
      type: "heatmap",
      source: HEAT_SOURCE,
      paint: {
        "heatmap-weight": 1,
        "heatmap-intensity": 1,
        "heatmap-radius": 18,
        "heatmap-opacity": 0.85,
      },
    });
  }
}

export function setHeatmapVisibility(map: Map, visible: boolean) {
  if (!map.getLayer(HEAT_LAYER)) return;
  map.setLayoutProperty(HEAT_LAYER, "visibility", visible ? "visible" : "none");
}

export function clearHeatmap(map: Map) {
  if (map.getLayer(HEAT_LAYER)) map.removeLayer(HEAT_LAYER);
  if (map.getSource(HEAT_SOURCE)) map.removeSource(HEAT_SOURCE);
}

/**
 * Falls Backend Linien liefert: wir samplen Punkte entlang der Linien
 * und füttern die Heatmap mit Punkten (MapLibre heatmap = point-source).
 */
export function sampleLineToPoints(line: LineString, stepMetersApprox = 50): Position[] {
  // Minimal/approx: step nach Anzahl Segmente; echte Meter-Berechnung wäre aufwendiger (Haversine).
  // Für “minimal setup” reicht das. Backend kann besser vorverarbeiten.
  const coords = line.coordinates;
  if (coords.length < 2) return coords;

  const points: Position[] = [];
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i], b = coords[i + 1];
    const n = 6; // fixe Samples pro Segment (minimal)
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      points.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return points;
}
