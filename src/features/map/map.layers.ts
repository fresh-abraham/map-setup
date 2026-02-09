// src/features/map/map.layers.ts
import type { Map } from "maplibre-gl";
import type { DatasetKind, DatasetLayerStyle } from "./map.types";

export function ensureDatasetLayer(
  map: Map,
  id: string,
  kind: DatasetKind,
  style: DatasetLayerStyle | undefined
) {
  const sourceId = `ds:${id}`;
  const layerId = `ds:${id}:layer`;

  if (map.getLayer(layerId)) return;

  if (kind === "points") {
    map.addLayer({
      id: layerId,
      type: "circle",
      source: sourceId,
      paint: {
        "circle-radius": style?.radius ?? 6,
        "circle-color": style?.color ?? "#2563eb",
        "circle-opacity": style?.opacity ?? 1,
      },
    });
  }

  if (kind === "lines") {
    map.addLayer({
      id: layerId,
      type: "line",
      source: sourceId,
      paint: {
        "line-width": style?.width ?? 3,
        "line-color": style?.color ?? "#16a34a",
        "line-opacity": style?.opacity ?? 1,
      },
    });
  }

  if (kind === "polygons") {
    map.addLayer({
      id: layerId,
      type: "fill",
      source: sourceId,
      paint: {
        "fill-color": style?.color ?? "#f59e0b",
        "fill-opacity": style?.opacity ?? 0.35,
      },
    });
  }
}

export function setLayerVisibility(map: Map, layerId: string, visible: boolean) {
  if (!map.getLayer(layerId)) return;
  map.setLayoutProperty(layerId, "visibility", visible ? "visible" : "none");
}

export function setLayerOpacity(map: Map, layerId: string, kind: DatasetKind, opacity: number) {
  if (!map.getLayer(layerId)) return;

  if (kind === "points") map.setPaintProperty(layerId, "circle-opacity", opacity);
  if (kind === "lines") map.setPaintProperty(layerId, "line-opacity", opacity);
  if (kind === "polygons") map.setPaintProperty(layerId, "fill-opacity", opacity);
}
