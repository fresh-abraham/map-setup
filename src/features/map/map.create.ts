import maplibregl, { Map } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { env } from "../../app/config/env";


export function createMap(container: HTMLElement): Map {
  const styleUrl = `https://api.maptiler.com/maps/streets-v2/style.json?key=${env.MAPTILER_KEY}`;

  const map = new maplibregl.Map({
    container,
    style: styleUrl,
    center: [13.405, 52.52],
    zoom: 11,
  });

  map.addControl(new maplibregl.NavigationControl(), "top-right");
  return map;
}
