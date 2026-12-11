export type WaveformMode = 'per-channel' | 'mono-sum';
export interface PeakColumns {
  columns: number;
  lanes: number;
  mins: Float32Array<ArrayBuffer>[];
  maxs: Float32Array<ArrayBuffer>[];
}
export interface PeakRange {
  min: number;
  max: number;
}
export interface WaveformSection {
  startFrame: number;
  frames: number;
  totalFrames: number;
  mode: WaveformMode;
}
export interface WaveformUpdate {
  envelope: PeakRange[][];
  phase: 'overview' | 'full';
  progress: number;
}
export interface WaveformStreamOptions {
  readSection: (
    start: number,
    count: number,
  ) => Promise<ReadonlyArray<ArrayLike<number>>> | ReadonlyArray<ArrayLike<number>>;
  totalFrames: number;
  sampleRate: number;
  channels: number;
  columns: number;
  mode?: WaveformMode;
  sectionSeconds?: number;
  overviewProbes?: number;
  probeSeconds?: number;
  updateMs?: number;
  onUpdate?: ((update: WaveformUpdate) => void) | null;
  isCancelled?: () => boolean;
  now?: () => number;
}
export interface WaveformResult {
  envelope: PeakRange[][];
  complete: boolean;
}
export function createPeakColumns(options: { columns: number; lanes: number }): PeakColumns;
export function foldSection(
  target: PeakColumns,
  planes: ReadonlyArray<ArrayLike<number>>,
  section: WaveformSection,
): void;
export function mergedEnvelope(
  full: PeakColumns,
  overview: PeakColumns | null,
  coveredColumns: number,
): PeakRange[][];
export function streamWaveformPeaks(options: WaveformStreamOptions): Promise<WaveformResult>;
export const WAVEFORM_OVERVIEW_PROBES: 256;
export class WaveformStreamCancelled extends Error {
  constructor();
}
