import type { Map } from "maplibre-gl";
import type { FeatureCollection, Geometry } from "../../shared/types/geojson";

export function upsertGeoJsonSource(
  map: Map,
  sourceId: string,
  data: FeatureCollection<Geometry>
) {
  const existing = map.getSource(sourceId) as any;
  if (existing?.setData) {
    existing.setData(data);
    return;
  }
  map.addSource(sourceId, { type: "geojson", data });
}
