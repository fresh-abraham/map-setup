// import { httpGet } from "../../../shared/lib/http";
// import type { FeatureCollection } from "../../../shared/types/geojson";

// export async function fetchDatasetGeoJson(datasetId: string) {
//   return httpGet<FeatureCollection>(`/datasets/${datasetId}.geojson`);
// }

import type { FeatureCollection } from "../../../shared/types/geojson";

export async function fetchDatasetGeoJson(datasetId: string) {
  const res = await fetch(`/datasets/${datasetId}.geojson`);
  if (!res.ok) throw new Error(`Failed to load dataset ${datasetId}: HTTP ${res.status}`);
  return res.json() as Promise<FeatureCollection>;
}
