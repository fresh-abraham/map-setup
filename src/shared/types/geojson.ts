export type Position = [number, number];

export type Point = { type: "Point"; coordinates: Position };
export type LineString = { type: "LineString"; coordinates: Position[] };
export type Polygon = { type: "Polygon"; coordinates: Position[][] };

export type Geometry = Point | LineString | Polygon;

export type Feature<G extends Geometry = Geometry> = {
  type: "Feature";
  id?: string | number;
  properties?: Record<string, any>;
  geometry: G;
};

export type FeatureCollection<G extends Geometry = Geometry> = {
  type: "FeatureCollection";
  features: Feature<G>[];
};
