export interface ExactSampleRate {
  numerator: number;
  denominator: number;
}
export interface IdentityResamplingKernel {
  readonly inRate: number;
  readonly outRate: number;
  readonly L: number;
  readonly M: number;
  readonly identity: true;
  readonly halfLength: number;
  readonly taps: number;
  readonly phases: null;
}
export interface ConvertingResamplingKernel {
  readonly inRate: number;
  readonly outRate: number;
  readonly L: number;
  readonly M: number;
  readonly identity: false;
  readonly halfLength: number;
  readonly taps: number;
  readonly phases: Float32Array<ArrayBuffer>;
}
export type ResamplingKernel = IdentityResamplingKernel | ConvertingResamplingKernel;
export interface FrameSpan {
  start: number;
  end: number;
}
export interface ResamplableSource {
  sampleRate: number;
  frames: number;
  channels: number;
  read(
    frame: number,
    count: number,
    signal?: AbortSignal,
  ): Promise<Float32Array[]> | Float32Array[];
}
export type ResampledSource<T extends ResamplableSource> = Omit<
  T,
  'sampleRate' | 'frames' | 'read'
> & {
  sampleRate: number;
  frames: number;
  durationSeconds: number;
  sourceSampleRate: number;
  read(frame: number, count: number, signal?: AbortSignal): Promise<Float32Array<ArrayBuffer>[]>;
};
export function exactSampleRate(rate: number): ExactSampleRate;
export function integerSampleRate(rate: number): number;
export function createResamplingKernel(inRate: number, outRate: number): ResamplingKernel;
export function resampledLength(kernel: ResamplingKernel, inputFrames: number): number;
export function inputSpanFor(kernel: ResamplingKernel, outFrame: number, count: number): FrameSpan;
export function resampleInto<T extends Float32Array | Float64Array>(
  kernel: ResamplingKernel,
  input: Float32Array | Float64Array,
  inputStart: number,
  outFrame: number,
  count: number,
  out: T,
  outOffset?: number,
): T;
export function resamplingSource<T extends ResamplableSource>(
  source: T,
  outRate: number,
  options?: {
    frames?: number | null;
  },
): T | ResampledSource<T>;
