import { create } from "zustand";
import type { Map } from "maplibre-gl";
import type { DatasetId, RouteWaypoint } from "./map.types";

type Store = {
  map: Map | null;
  setMap: (m: Map | null) => void;

  // registry: welche source/layer IDs wir für Datensätze angelegt haben
  datasetIds: Set<DatasetId>;
  registerDataset: (id: DatasetId) => void;
  unregisterDataset: (id: DatasetId) => void;

  waypoints: RouteWaypoint[];
  setWaypoints: (wps: RouteWaypoint[]) => void;
};

export const useMapStore = create<Store>((set, get) => ({
  map: null,
  setMap: (m) => set({ map: m }),

  datasetIds: new Set(),
  registerDataset: (id) => set({ datasetIds: new Set(get().datasetIds).add(id) }),
  unregisterDataset: (id) => {
    const s = new Set(get().datasetIds);
    s.delete(id);
    set({ datasetIds: s });
  },

  waypoints: [],
  setWaypoints: (wps) => set({ waypoints: wps }),
}));
