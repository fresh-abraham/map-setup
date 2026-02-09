import type { FeatureCollection, Geometry } from "../../shared/types/geojson";

export type LngLat = [number, number]; // [lng, lat]

export type DatasetId = string;

export type DatasetKind = "points" | "lines" | "polygons";

export type DatasetLayerStyle = {
  color?: string;     // CSS color
  width?: number;     // line width
  radius?: number;    // point radius
  opacity?: number;   // 0..1
};

export type DatasetLayer = {
  id: DatasetId;
  kind: DatasetKind;
  data: FeatureCollection<Geometry>;
  visible: boolean;
  style?: DatasetLayerStyle;
};

export type RouteWaypoint = {
  id: string;
  coord: LngLat;
  label?: string;
};

export type RouteResult = {
  geometry: FeatureCollection; // oder Geometry(LineString) – je nach Backend
  distance_m?: number;
  duration_s?: number;
};

export type HeatmapInput =
  | { type: "points"; data: FeatureCollection }        // ideal: Backend liefert Punkte
  | { type: "lines"; data: FeatureCollection };        // falls Backend Linien liefert (Frontend sampelt)

export type MapViewApi = {
  // Basics
  setView: (center: LngLat, zoom?: number) => void;
  fitToGeoJson: (fc: FeatureCollection, padding?: number) => void;

  // Feature 2: Datensatz-Layer
  upsertDatasetLayer: (layer: DatasetLayer) => void;
  setDatasetVisibility: (id: DatasetId, visible: boolean) => void;
  setDatasetOpacity: (id: DatasetId, opacity: number) => void;
  removeDatasetLayer: (id: DatasetId) => void;

  // Feature 1: Routing
  setWaypoints: (wps: RouteWaypoint[]) => void;        // zeigt Marker + Linie (wenn result vorhanden)
  drawRoute: (route: RouteResult) => void;             // zeichnet die Route
  clearRoute: () => void;

  // Feature 3: Heatmap
  showApprovedHeatmap: (input: HeatmapInput) => void;
  setHeatmapVisibility: (visible: boolean) => void;
  clearHeatmap: () => void;
};
