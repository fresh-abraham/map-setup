import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { MapViewApi } from "./map.types";
import { createMap } from "./map.create";
import { useMapStore } from "./map.store";
import { createMapViewApi } from "./map.api";

type Props = {
  className?: string;
  style?: React.CSSProperties;
};

export const MapView = forwardRef<MapViewApi, Props>(function MapView(props, ref) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<ReturnType<typeof createMap> | null>(null);

  const setMap = useMapStore((s) => s.setMap);

  useEffect(() => {
    if (!hostRef.current) return;

    const map = createMap(hostRef.current);
    mapRef.current = map;
    setMap(map);

    return () => {
      map.remove();
      mapRef.current = null;
      setMap(null);
    };
  }, [setMap]);

  useImperativeHandle(ref, () => createMapViewApi(() => mapRef.current), []);

  return (
    <div
      className={props.className}
      style={{ position: "relative", width: "100%", height: "100%", ...props.style }}
    >
      <div ref={hostRef} style={{ position: "absolute", inset: 0 }} />
    </div>
  );
});
