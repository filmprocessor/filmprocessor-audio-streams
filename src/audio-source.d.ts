export type PcmEncoding = 'int8u' | 'int8' | 'int16' | 'int24' | 'int32' | 'float32' | 'float64';
export interface InterleavedPcmFormat {
  channels: number;
  encoding: PcmEncoding;
  littleEndian: boolean;
  frames?: number | null;
}
export interface ByteRun {
  start: number;
  length: number;
}
export interface RangedByteSource {
  size: number;
  read(start: number, length: number, signal?: AbortSignal): Promise<Uint8Array> | Uint8Array;
  readMany?(runs: ByteRun[], signal?: AbortSignal): Promise<Uint8Array[]> | Uint8Array[];
  pin?(start: number, length: number): Promise<Uint8Array> | Uint8Array;
}
export interface SliceableByteSource {
  size: number;
  slice(
    start: number,
    end: number,
  ): {
    arrayBuffer(): Promise<ArrayBuffer>;
  };
  readMany?(runs: ByteRun[], signal?: AbortSignal): Promise<Uint8Array[]> | Uint8Array[];
  pin?(start: number, length: number): Promise<Uint8Array> | Uint8Array;
}
export type AudioByteSource = Blob | File | RangedByteSource | SliceableByteSource;
export type AudioContainer = 'wav' | 'rf64' | 'bw64' | 'aiff' | 'aifc' | 'mov' | 'mp4';
export interface AudioTrackInfo {
  index: number;
  codec: 'pcm' | 'aac';
  sampleRate: number;
  channels: number;
  bitDepth: number | null;
  sampleFormat: PcmEncoding | null;
  labels: string[] | null;
  frames: number;
  leadFrames: number;
  enabled?: boolean;
  inMovie?: boolean;
  alternateGroup?: number;
  languageCode?: number | null;
  sourceCodec?: string;
  sampleEntry?: string;
}
export interface RangedAudioSource {
  container: AudioContainer;
  sampleRate: number;
  channels: number;
  frames: number;
  durationSeconds: number;
  labels: string[] | null;
  bitDepth: number | null;
  tracks: AudioTrackInfo[];
  chosenTrackIndexes: number[];
  timingWarning: string | null;
  read(frame: number, count: number, signal?: AbortSignal): Promise<Float32Array[]>;
  close(): Promise<void>;
}
export function decodeInterleavedPcm(
  bytes: ArrayBufferView,
  format: InterleavedPcmFormat,
  out: Array<Float32Array | Float64Array | number[]>,
  outOffset?: number,
): number;
export function labelsFromWaveChannelMask(mask: number, channels: number): string[] | null;
export function openRangedAudioSource(
  blob: AudioByteSource,
  options?: {
    trackIndexes?: number[] | null;
  },
): Promise<RangedAudioSource>;
export const MAX_PROGRAMME_CHANNELS: 32;
export class RangedAudioSourceError extends Error {
  constructor(
    message: string,
    options?: {
      code?: string;
      cause?: unknown;
    },
  );
  code: string;
}
