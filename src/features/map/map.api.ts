import type { Map } from "maplibre-gl";
import type { FeatureCollection, Geometry } from "../../shared/types/geojson";
import type { DatasetLayer, HeatmapInput, LngLat, MapViewApi, RouteResult, RouteWaypoint } from "./map.types";

import { upsertGeoJsonSource } from "./map.sources";
import { ensureDatasetLayer, setLayerOpacity, setLayerVisibility } from "./map.layers";
import { clearRoute, drawRouteOnMap, setWaypointsOnMap } from "./map.routing";
import { clearHeatmap, sampleLineToPoints, setHeatmapVisibility, showHeatmap } from "./map.heatmap";

export function createMapViewApi(getMap: () => Map | null): MapViewApi {
  function mustMap(): Map {
    const m = getMap();
    if (!m) throw new Error("Map not ready yet");
    return m;
  }

  return {
    setView(center: LngLat, zoom?: number) {
      const map = mustMap();
      map.easeTo({ center, zoom: zoom ?? map.getZoom() });
    },

    fitToGeoJson(fc: FeatureCollection, padding = 40) {
      const map = mustMap();
      // Minimal: bbox aus GeoJSON (ohne turf) – quick&dirty.
      const coords: [number, number][] = [];
      for (const f of fc.features) {
        const g: any = f.geometry;
        const push = (c: any) => coords.push(c);
        if (g.type === "Point") push(g.coordinates);
        if (g.type === "LineString") g.coordinates.forEach(push);
        if (g.type === "Polygon") g.coordinates.flat().forEach(push);
      }
      if (coords.length === 0) return;
      let minX = coords[0][0], minY = coords[0][1], maxX = coords[0][0], maxY = coords[0][1];
      for (const [x, y] of coords) {
        minX = Math.min(minX, x); minY = Math.min(minY, y);
        maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
      }
      map.fitBounds([[minX, minY], [maxX, maxY]], { padding });
    },

    upsertDatasetLayer(layer: DatasetLayer) {
      const map = mustMap();
      const sourceId = `ds:${layer.id}`;
      upsertGeoJsonSource(map, sourceId, layer.data as FeatureCollection<Geometry>);
      ensureDatasetLayer(map, layer.id, layer.kind, layer.style);
      setLayerVisibility(map, `ds:${layer.id}:layer`, layer.visible);
      if (layer.style?.opacity != null) {
        setLayerOpacity(map, `ds:${layer.id}:layer`, layer.kind, layer.style.opacity);
      }
    },

    setDatasetVisibility(id, visible) {
      const map = mustMap();
      setLayerVisibility(map, `ds:${id}:layer`, visible);
    },

    setDatasetOpacity(id, opacity) {
      const map = mustMap();
      // kind kennen wir hier nicht ohne registry – minimal: versuch alle paint props (optional).
      // “Best practice”: store hält kind pro dataset. Für minimal lassen wir’s über upsert laufen.
      // => Wenn du willst, ergänze registry: id->kind im store.
      // Hier: noop ohne kind.
      console.warn("setDatasetOpacity: store should track kind; use upsertDatasetLayer with style.opacity for now", id, opacity);
    },

    removeDatasetLayer(id) {
      const map = mustMap();
      const layerId = `ds:${id}:layer`;
      const sourceId = `ds:${id}`;
      if (map.getLayer(layerId)) map.removeLayer(layerId);
      if (map.getSource(sourceId)) map.removeSource(sourceId);
    },

    setWaypoints(wps: RouteWaypoint[]) {
      const map = mustMap();
      setWaypointsOnMap(map, wps);
    },

    drawRoute(route: RouteResult) {
      const map = mustMap();
      drawRouteOnMap(map, route.geometry);
    },

    clearRoute() {
      const map = mustMap();
      clearRoute(map);
    },

    showApprovedHeatmap(input: HeatmapInput) {
      const map = mustMap();

      if (input.type === "points") {
        showHeatmap(map, input.data);
        return;
      }

      // lines -> sample points
      const points = input.data.features.flatMap((f: any) => {
        if (f.geometry?.type !== "LineString") return [];
        return sampleLineToPoints(f.geometry);
      });

      const fc: FeatureCollection = {
        type: "FeatureCollection",
        features: points.map((p, i) => ({
          type: "Feature",
          id: i,
          properties: {},
          geometry: { type: "Point", coordinates: p },
        })),
      };

      showHeatmap(map, fc);
    },

    setHeatmapVisibility(visible: boolean) {
      const map = mustMap();
      setHeatmapVisibility(map, visible);
    },

    clearHeatmap() {
      const map = mustMap();
      clearHeatmap(map);
    },
  };
}
