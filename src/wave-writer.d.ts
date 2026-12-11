export type WaveBitDepth = 16 | 24 | 32;
export interface WaveSink {
  write(bytes: Uint8Array, position: number): Promise<void> | void;
}
export interface PositionedWritable {
  write(params: { type: 'write'; position: number; data: Uint8Array }): Promise<void>;
  close(): Promise<void>;
  abort?(): Promise<void>;
}
export interface WritableSink {
  write: (bytes: Uint8Array, position: number) => Promise<void>;
  close: () => Promise<void>;
  abort: () => Promise<void> | undefined;
}
export interface MemorySink {
  write(data: Uint8Array, position: number): Promise<void>;
  bytes(): Uint8Array<ArrayBuffer>;
  length: number;
}
export interface WaveWriterOptions {
  sampleRate: number;
  channels: number;
  bitDepth?: WaveBitDepth;
  float?: boolean;
  channelMask?: number;
  extraChunks?: Uint8Array[];
}
export interface WaveWriteResult {
  frames: number;
  dataBytes: number;
  fileBytes: number;
  rf64: boolean;
}
export function encodePcm(
  planes: ReadonlyArray<ArrayLike<number>>,
  frames: number,
  bitDepth: WaveBitDepth,
  float?: boolean,
): Uint8Array<ArrayBuffer>;
export function opfsWritableSink(writable: PositionedWritable): WritableSink;
export function memorySink(): MemorySink;
export class StreamingWaveWriter {
  constructor(sink: WaveSink, options: WaveWriterOptions);
  sink: WaveSink;
  format: {
    sampleRate: number;
    channels: number;
    bitDepth: WaveBitDepth;
    float: boolean;
  };
  channelMask: number;
  extraChunks: Uint8Array[];
  frames: number;
  dataBytes: number;
  position: number;
  headerLength: number;
  junkOffset: number;
  finished: boolean;
  dataSizeOffset?: number;
  begin(): Promise<void>;
  writeFrames(planes: ReadonlyArray<ArrayLike<number>>, frames?: number): Promise<void>;
  finish(): Promise<WaveWriteResult>;
}
