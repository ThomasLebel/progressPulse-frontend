/** Repères verticaux de la maquette, en pixels. */
export const AXIS_Y = 150;
const TOP_Y = 26;
const BOTTOM_Y = 110;
const SIDE_MARGIN = 8;

export interface PlacedPoint {
  x: number;
  y: number;
}

/** L'échelle va du minimum au maximum des données. */
export function placePoints(values: number[], width: number): PlacedPoint[] {
  const min = Math.min(...values);
  const range = Math.max(...values) - min;
  const innerWidth = width - SIDE_MARGIN * 2;

  return values.map((value, index) => ({
    // Un point seul, ou des valeurs toutes égales : au milieu.
    x: values.length === 1 ? width / 2 : SIDE_MARGIN + (innerWidth * index) / (values.length - 1),
    y: range === 0 ? (TOP_Y + BOTTOM_Y) / 2 : BOTTOM_Y - ((value - min) / range) * (BOTTOM_Y - TOP_Y),
  }));
}

export function getNearestIndex(points: PlacedPoint[], x: number): number {
  let nearest = 0;
  points.forEach((point, index) => {
    if (Math.abs(point.x - x) < Math.abs(points[nearest].x - x)) nearest = index;
  });
  return nearest;
}
