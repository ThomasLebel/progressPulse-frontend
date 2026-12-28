import { useState } from "react";

export interface ChartPoint {
  value: number;
  /** Date affichée quand le point est choisi : « 18 déc. ». */
  date: string;
}

/** Point choisi d'un graphique : le dernier à l'ouverture, et quand les données changent. */
export function useSelectedPoint<Point extends ChartPoint>(points: Point[]) {
  const dataKey = points.map(({ value, date }) => `${date}:${value}`).join("|");
  const [selection, setSelection] = useState({ dataKey, index: points.length - 1 });
  const index = selection.dataKey === dataKey ? selection.index : points.length - 1;

  return {
    index,
    /** Absent si le graphique est vide. */
    point: points[index] as Point | undefined,
    select: (selectedIndex: number) => setSelection({ dataKey, index: selectedIndex }),
  };
}
