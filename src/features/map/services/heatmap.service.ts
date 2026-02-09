import { httpGet } from "../../../shared/lib/http";
import type { FeatureCollection } from "../../../shared/types/geojson";

// Best: Backend liefert Punkte (approved route heat points)
export async function fetchApprovedRouteHeatPoints(gstId: string) {
  return httpGet<FeatureCollection>(`/gst/${gstId}/approved-route-heat-points`);
}

// Alternative: Backend liefert Linien (approved routes)
export async function fetchApprovedRoutesLines(gstId: string) {
  return httpGet<FeatureCollection>(`/gst/${gstId}/approved-routes-lines`);
}
