import { useEffect, useRef, useState } from "react";
import { MapView } from "../features/map/MapView";
import type { MapViewApi } from "../features/map/map.types";
import { requestRoute } from "../features/map/services/routing.service";
import { fetchDatasetGeoJson } from "../features/map/services/datasets.service";
import { fetchApprovedRouteHeatPoints } from "../features/map/services/heatmap.service";

export function MapPage() {
  const mapRef = useRef<MapViewApi | null>(null);
  const [heatOn, setHeatOn] = useState(true);

  useEffect(() => {
    // 1) Dataset layer laden und anzeigen
    (async () => {
      const roads = await fetchDatasetGeoJson("roads");
      mapRef.current?.upsertDatasetLayer({
        id: "roads",
        kind: "lines",
        data: roads as any,
        visible: true,
        style: { color: "#16a34a", width: 3, opacity: 0.9 },
      });

      const areas = await fetchDatasetGeoJson("restricted_areas");
      mapRef.current?.upsertDatasetLayer({
        id: "restricted_areas",
        kind: "polygons",
        data: areas as any,
        visible: true,
        style: { color: "#f59e0b", opacity: 0.25 },
      });
    })();
  }, []);

  async function runRoutingDemo() {
    const waypoints = [
      { id: "a", coord: [13.3889, 52.517], label: "Start" },
      { id: "b", coord: [13.405, 52.52], label: "Stop 1" },
      { id: "c", coord: [13.4286, 52.523], label: "Ziel" },
    ];

    mapRef.current?.setWaypoints(waypoints);

    const route = await requestRoute(waypoints);
    mapRef.current?.drawRoute(route);
    mapRef.current?.fitToGeoJson(route.geometry);
  }

  async function loadHeatmapForGst(gstId: string) {
    const points = await fetchApprovedRouteHeatPoints(gstId);
    mapRef.current?.showApprovedHeatmap({ type: "points", data: points });
    mapRef.current?.setHeatmapVisibility(true);
    setHeatOn(true);
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", height: "100vh" }}>
      <div style={{ padding: 12, borderRight: "1px solid #ddd" }}>
        <h3>Controls</h3>

        <button onClick={runRoutingDemo}>Route (mit Zwischenstopps)</button>

        <div style={{ marginTop: 12 }}>
          <button onClick={() => mapRef.current?.setDatasetVisibility("roads", true)}>Roads ON</button>{" "}
          <button onClick={() => mapRef.current?.setDatasetVisibility("roads", false)}>Roads OFF</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={() => loadHeatmapForGst("GST-123")}>Heatmap für GST-123 laden</button>{" "}
          <button
            onClick={() => {
              const next = !heatOn;
              mapRef.current?.setHeatmapVisibility(next);
              setHeatOn(next);
            }}
          >
            Heatmap toggle
          </button>
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={() => mapRef.current?.clearRoute()}>Route löschen</button>{" "}
          <button onClick={() => mapRef.current?.clearHeatmap()}>Heatmap löschen</button>
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <MapView ref={mapRef} />
      </div>
    </div>
  );
}
