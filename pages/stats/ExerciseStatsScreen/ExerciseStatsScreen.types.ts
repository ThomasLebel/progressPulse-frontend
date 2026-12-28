import { ChartPoint } from '../../../components/LineChart';
import { PerformanceSet } from '../../../shared/types';

export interface SessionPerformance {
  /** « 18 déc. 2026 » */
  date: string;
  sets: PerformanceSet[];
  volume: number;
}

export interface VolumeChart {
  points: ChartPoint[];
  /** Repères sous l'axe. */
  startLabel: string;
  endLabel: string;
}
