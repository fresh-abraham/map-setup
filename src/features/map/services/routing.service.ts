import { httpPost } from "../../../shared/lib/http";
import type { RouteResult, RouteWaypoint } from "../map.types";

export async function requestRoute(waypoints: RouteWaypoint[]) {
  // Backend soll idealerweise GeoJSON liefern (LineString/FeatureCollection)
  return httpPost<RouteResult>("/routing/route", { waypoints });
}
