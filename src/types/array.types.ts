import type { ITrack } from "./music.types";

export const recentlyPlayed: ITrack[] = [];
export const topTracks: ReadonlyArray<ITrack[]> = [];

type TAudioVisualizerBar = [frequency: number, amplitude: number];
export const bars: TAudioVisualizerBar[] = [
  [60, 0.8],
  [120, 0.6],
  [180, 0.9],
];

type TTimeFormat = [minutes: number, seconds: number];
export const timeFormat: TTimeFormat = [0, 0];

export function formatDuration(duration: number): TTimeFormat {
  return [Math.floor(duration / 60), duration % 60];
}
