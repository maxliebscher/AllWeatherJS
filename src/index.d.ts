import type {
  Camera, Color, Group, InstancedMesh, Matrix3, Object3D,
  PerspectiveCamera, Scene, Texture, Vector3, Vector4, WebGLRenderer
} from 'three';
import type { WebGPURenderer } from 'three/webgpu';

export type WeatherQuality = 'low' | 'medium' | 'high';
export type WeatherPreset = 'clear' | 'fair' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'storm' | 'snow';
export type Season = 0 | 1 | 2 | 3;
export type Point2 = { x: number; z: number };
export type Point3 = { x: number; y: number; z: number };
export type RGB = { r: number; g: number; b: number };

export interface WeatherProfile {
  clouds: number;
  speed: number;
  rain: number;
  fog: number;
  snow: number;
  storm: number;
}
export type WeatherControls = Partial<WeatherProfile>;
export interface ObserverPosition extends Point2 { y?: number }
interface CloudscapeLayers {
  spacing: number;
  /** Raise and deepen the cloud field for a long view. 1 (default) to 5. */
  verticalScale?: number;
  /** Height of the rippled cloud sheet in metres, above the main bank. */
  middleHeight?: number;
  /** Height of the ice sheet in metres, above the middle sheet. */
  cirrusHeight?: number;
  development: number;
  streets: number;
  shelf: number;
  cirrus: number;
  ripples: number;
  stratus: number;
  /** Green cast below a deep, wet storm. Lights the underside from the horizon. */
  green: number;
}
type CloudArea = Point2 & { width: number; depth: number };
type CloudFootprint = Readonly<Point2 & { across: number; along: number }>;
export interface CloudscapeOptions extends Partial<CloudscapeLayers> {
  bearing?: number;
  shower?: CloudArea;
  opening?: CloudArea;
}
export interface Cloudscape extends CloudscapeLayers {
  axisX: number;
  axisZ: number;
  originX: number;
  originZ: number;
  shower: CloudFootprint | null;
  opening: CloudFootprint | null;
}
export interface WeatherOptions {
  preset?: WeatherPreset | WeatherControls;
  /** Regional cloud control for sky illumination, independent of local cloud density. */
  ambientCover?: number;
  hour?: number;
  day?: number;
  latitude?: number;
  north?: number;
  season?: Season;
  direction?: number;
  seed?: number;
  timeScale?: number;
  forecastEvery?: number;
  localRain?: boolean;
  transition?: number;
  flashes?: boolean;
  onLightning?: (flash: StrikeSource) => void;
  stormFront?: StormFront | null;
  rainbow?: number;
  cloudscape?: CloudscapeOptions | null;
}

export interface StrikeSource extends Point3 {
  id?: number;
  time?: number;
  strength?: number;
  /** Widens the glow inside a large, distant storm. Defaults to 1. */
  spread?: number;
}
export interface StrikeEnvelope {
  id?: number;
  age: number;
  leader: number;
  bolt: number;
  returnStroke: number;
  impact: number;
  afterglow: number;
  charge: number;
  source: StrikeSource | null;
  cloudX?: number;
  cloudZ?: number;
}
export interface StormFrontSample extends StrikeEnvelope {
  elapsed: number;
  phase: number;
  progress: number;
  weight: number;
  originX: number;
  originZ: number;
  axisX: number;
  axisZ: number;
  twist: number;
  scale: number;
  local: number;
  gust: number;
  speed: number;
  windX: number;
  windZ: number;
  band: number;
  rain: number;
  spray: number;
  storm: number;
  clouds: number;
  fog: number;
  travel: number;
  coveredTime: number;
  event: number;
}
export interface StormFront {
  readonly duration: number;
  readonly direction: number;
  readonly origin: Readonly<Point2>;
  readonly span: number;
  readonly seed: number;
  readonly events: readonly StrikeSource[];
  sample(seconds: number, x?: number, z?: number, out?: StormFrontSample): StormFrontSample;
}

export interface WeatherState extends WeatherProfile {
  ambientCover?: number;
  time: number;
  hour: number;
  day: number;
  season: Season;
  rainbow: number;
  flow: Point3;
  airTravel: number;
  windX: number;
  windZ: number;
  wind: number;
  sun: Point3;
  moon: Point3;
  horizon: RGB;
  tint: RGB;
  passage: StormFrontSample | null;
  strike: StrikeEnvelope | null;
  front: number;
  charge: number;
  flash: StrikeSource & { time: number; id: number };
  wetness: number;
  leafWater: number;
  fabric: number;
  snowCover: number;
  night: number;
  sunset: number;
  daylight: number;
  moonlight: number;
  sunlight: number;
  ambient: number;
  cloudscape?: Readonly<Cloudscape> | null;
  vortex?: { x: number; z: number; radius: number; time: number; rate: number; weight: number };
}
export interface WeatherController {
  readonly state: WeatherState;
  readonly preset: WeatherPreset | 'custom';
  readonly stormFront: StormFront | null;
  set(value: WeatherPreset | WeatherControls, options?: { immediate?: boolean }): WeatherState;
  setHour(hour: number): WeatherState;
  setDirection(degrees: number): void;
  setStormFront(front: StormFront | null): WeatherState;
  update(dt: number, observer?: ObserverPosition): WeatherState;
}

export const presets: Readonly<Record<WeatherPreset, Readonly<WeatherProfile>>>;
export function createWeather(options?: WeatherOptions): WeatherController;
export function nextWeather(input: { season: Season; hour: number; day: number; weather: WeatherPreset | 'custom' }, window: number): WeatherPreset;
export function sunPosition(hour: number, day?: number, latitude?: number, north?: number, out?: Point3): Point3;

export interface StormFrontOptions {
  duration?: number;
  direction?: number;
  seed?: number;
  origin?: Point2;
  span?: number;
}
export function createStormFront(options?: StormFrontOptions): StormFront;
export function writeStormUniforms(passage: StormFrontSample | null, axis: Vector4, timing: Vector4): void;
export const stormFieldGLSL: string;
export const stormBendGLSL: string;

export interface SkyOptics {
  /** Clear-air turbidity from 1 to 10. Defaults to 3, a clear temperate day. */
  turbidity?: number;
  /** Diffuse ground reflectance from 0 to 1. Defaults to 0.2. */
  groundAlbedo?: number;
}
export interface SkyFields extends SkyOptics {
  daylight: Uint8Array;
  noise: Uint8Array;
}
export interface AtmosphereTables extends SkyOptics {
  beam: Float32Array;
  bounce: Float32Array;
}
export function prepareSky(options?: SkyOptics & { worker?: boolean }): Promise<SkyFields & Required<SkyOptics>>;
export function prepareAtmosphere(options?: SkyOptics & { worker?: boolean }): Promise<AtmosphereTables & Required<SkyOptics>>;

export const cloudFormKinds: readonly ['congestus', 'supercell', 'lenticular', 'kelvin-helmholtz', 'mammatus'];
export type CloudFormKind = typeof cloudFormKinds[number];
export interface CloudFormVolume {
  readonly kind: CloudFormKind;
  readonly width: number;
  readonly height: number;
  readonly depth: number;
  /** R8 interior profile, X fastest. Share the arrays read-only across placements. */
  readonly data: Uint8Array;
  /** Half-resolution distance and two packed material nibbles. Absent on the original R8 files. */
  readonly distance?: Uint8Array;
  readonly material?: Uint8Array;
}
type CloudFormBytes = ArrayBuffer | Uint8Array;
export function prepareCloudForm(kind: CloudFormKind, options?: {
  worker?: boolean;
  load?: (url: URL) => CloudFormBytes | Promise<CloudFormBytes>;
}): Promise<CloudFormVolume>;
export interface CloudForm {
  volume: CloudFormVolume;
  /** World centre and full box dimensions in metres, Y up. */
  position: Point3;
  size: Point3;
  /** Degrees clockwise from -Z. Defaults to zero. */
  bearing?: number;
  /** Extinction multiplier from 0 to 4. Defaults to 1. */
  density?: number;
  /** Fraction of horizontal advection, from 0 to 1. Defaults to 1. */
  drift?: number;
  /** Frayed margin at the sides of the box, as a share of its width. 0 to 0.25, defaults to 0. */
  edge?: number;
}
export interface SkyStats {
  cloudTarget: readonly [number, number];
  primarySteps: number;
  lightSamples: number;
  layers: number;
  integration: string;
  noiseResolution: number;
  cloudForms: number;
  /** Updates left in the current sliced lighting pass, and complete grids published. */
  formLighting: { mode: 'analytic' | 'neural'; pending: number; writes: number };
  shadow: { width: number; taps: number; frames: number; writes: number };
  /** settling counts the refinement frames left for a still view. */
  history: { first: number; reused: number; stationary: number; settling: number; traced: readonly [number, number] };
}
export interface CloudShadowUniforms {
  cloudShadeMap: { value: Texture };
  cloudAxisU: { value: Vector3 };
  cloudAxisV: { value: Vector3 };
  cloudCentre: { value: Vector3 };
  cloudStrength: { value: number };
  cloudAir: { value: Color };
  cloudPath: { value: number };
}
export interface WeatherSkyOptions extends SkyOptics {
  scene: Scene;
  renderer: WebGLRenderer | WebGPURenderer;
  camera: PerspectiveCamera;
  quality?: WeatherQuality;
  fields?: SkyFields;
  atmosphere?: boolean | AtmosphereTables;
  cloudForms?: readonly CloudForm[];
  /** Optional indirect light model for placed volumes. Defaults to analytic. */
  cloudFormLighting?: 'analytic' | 'neural';
  /** Full passes averaged after a view has stopped moving, 0–64. Large passes are spread over several updates. Defaults to 0. */
  settle?: number;
  /** Compile rain, snow, lightning, rainbow, squall and tornado code only when the weather first needs it. Defaults to false. */
  staged?: boolean;
}
export interface SkyVariant {
  /** The state carries a cloudscape. */
  layered?: boolean;
  /** Number of placed cloud forms, 0–4. */
  forms?: number;
  /** Include the code for storms and precipitation. */
  storms?: boolean;
  /** The cloudscape has a verticalScale above 1 or a green cast. Implied by placed forms. */
  raised?: boolean;
}
export interface WeatherSky {
  readonly sky: Object3D;
  readonly shadowUniforms: CloudShadowUniforms;
  readonly reflection: {
    skyTexture: { value: Texture };
    toSky: { value: Matrix3 };
    waterHorizon: { value: Color };
  };
  readonly airUniforms: { airVolume: { value: Texture } } | null;
  invalidateHistory(options?: { releaseTargets?: boolean }): void;
  stats(): SkyStats;
  /** Replace the complete list (0–4 entries) on the next update. */
  setCloudForms(forms: readonly CloudForm[]): void;
  /** Stage a replacement in small batches for the given unit sun or moon direction.
   * Returns false if superseded or disposed. The optional callback receives elapsed milliseconds per batch. */
  prepareCloudForms(forms: readonly CloudForm[], direction: Point3, onSlice?: (ms: number) => void, options?: {
    /** Keep the accumulated picture. For a change that nobody can see yet, such as a slot at weight 0. */
    keepHistory?: boolean;
    /** Volumes whose textures stay on the GPU while they are not placed. */
    hold?: readonly CloudFormVolume[];
  }): Promise<boolean>;
  /** Optical depth of each placement from 0 to 1, in list order. Costs one uniform. Missing entries are 1. */
  fadeCloudForms(weights: readonly number[], detail?: number): void;
  /** Smooths the grain of moving frames, 0 to 1. For an eye inside a cloud. */
  setMotionFilter(value?: number): void;
  /** Share of the cloud target that a moving frame traces along each axis, 0.25 to 1. Null restores the default. */
  setMotionScale(value?: number | null): void;
  /** Linear 2:1 equirectangular Radiance image of the last updated sky. */
  exportHDR(options?: { width?: 2048 | 4096 }): Promise<Uint8Array<ArrayBuffer>>;
  /** Build one shader variant ahead of its first use, off this thread where the browser can. */
  compile(variant?: SkyVariant): Promise<void>;
  setCamera(camera: PerspectiveCamera): void;
  update(state: WeatherState, quality?: WeatherQuality): void;
  dispose(): void;
}
export function createWeatherSky(options: WeatherSkyOptions): Promise<WeatherSky>;

export interface StrikeBranch {
  readonly height: readonly [number, number];
  readonly bearing?: number;
  readonly spread?: number;
  readonly strength?: number;
}
export interface StrikeDefinition {
  time: number;
  start: Point3;
  end: Point3;
  cloud?: Point3;
  via?: readonly Point3[];
  branches?: readonly StrikeBranch[];
  seed?: number;
  strength?: number;
  ground?: boolean;
  width?: number;
  forks?: number;
  sway?: number;
  ignition?: number;
  discharge?: number;
  afterglow?: number;
}
export interface StrikeEvent {
  readonly id: number;
  readonly time: number;
  readonly start: Readonly<Point3>;
  readonly end: Readonly<Point3>;
  readonly cloud: Readonly<Point3>;
  readonly via: readonly Readonly<Point3>[];
  readonly branches: readonly StrikeBranch[];
  readonly seed: number;
  readonly strength: number;
  readonly ground: boolean;
  readonly width: number;
  readonly forks: number;
  readonly sway: number;
  readonly ignition: number;
  readonly discharge: number;
  readonly afterglow: number;
  readonly from: number;
  readonly until: number;
}
export interface StrikePath {
  level: number;
  points: Point3[];
  length: number;
  times: number[];
  thick: number[];
  power: number[];
  cooling: number[];
}
export interface StrikeChannel {
  length: number;
  paths: StrikePath[];
}
export interface StrikeClosestPoint extends Point3 { distance: number }
export interface StrikeLight {
  id: number;
  time: number;
  strength: number;
  active: boolean;
  age: number;
  leader: number;
  bolt: number;
  returnStroke: number;
  impact: number;
  afterglow: number;
  charge: number;
  intensity: number;
  cooling: number;
  position: Point3;
  points: Array<Point3 & { intensity: number }>;
  color: RGB;
  contact: (Point3 & { intensity: number }) | null;
  cloud: Point3 & { intensity: number };
}
export interface StrikeTimeline {
  readonly events: readonly StrikeEvent[];
  channels: StrikeChannel[];
  readonly lights: StrikeLight[];
  readonly time: number;
  sample(seconds: number, index: number): StrikeLight;
  sample(seconds: number, index: number, out: Partial<StrikeLight>): Partial<StrikeLight>;
  setTime(seconds: number): StrikeLight[];
  applyTo<T extends object>(state: T, out?: Partial<T>): T;
  closest(index: number, target: Point3, out?: Partial<StrikeClosestPoint>): StrikeClosestPoint;
}
export function createStrikeTimeline(options?: {
  strikes?: readonly StrikeDefinition[];
  lightPoints?: number;
  groundAt?: GroundAt;
}): StrikeTimeline;

export interface ThreeObjectOptions { scene: Object3D }
export function createLightning(options: ThreeObjectOptions & {
  seed?: number;
  groundAt?: GroundAt;
  /** Widest channel in metres, 3.9 by default. Raise it for a storm seen from many kilometres away. */
  maxWidth?: number;
}): {
  readonly group: Group;
  readonly visible: boolean;
  readonly eventId: number;
  update(camera: Camera, state: WeatherState): void;
  dispose(): void;
};
export function createDirectedStrikes(options: ThreeObjectOptions & {
  strikes?: readonly StrikeDefinition[];
  lightPoints?: number;
  groundAt?: GroundAt;
  radiance?: number;
  glow?: number;
  minPixels?: number;
}): {
  readonly group: Group;
  readonly timeline: StrikeTimeline;
  readonly events: readonly StrikeEvent[];
  readonly lights: StrikeLight[];
  setTime(seconds: number): StrikeLight[];
  update(camera: Camera, options?: { height?: number }): void;
  dispose(): void;
  sample: StrikeTimeline['sample'];
  applyTo: StrikeTimeline['applyTo'];
  closest: StrikeTimeline['closest'];
};

export type GroundAt = (x: number, z: number) => number | null;
export function createMistBanks(options: ThreeObjectOptions & {
  groundAt: GroundAt;
  origin?: Point2;
  radius?: number;
  count?: number;
  seed?: number;
}): {
  readonly mesh: InstancedMesh;
  update(camera: Camera, state: WeatherState, amount?: number): void;
  dispose(): void;
};

export interface TornadoOptions {
  scene: Object3D;
  renderer: WebGLRenderer | WebGPURenderer;
  fields?: SkyFields;
  path?: readonly { time: number; x: number; z: number }[];
  life?: readonly VortexLifeInput[];
  groundAt?: GroundAt;
  cloudBase?: number;
  lean?: Point2;
  sway?: number;
  seed?: number;
  debris?: number;
  detail?: number;
  density?: number;
  dustColor?: number;
  debrisColor?: number;
}
export interface VortexState extends Point2 {
  y: number;
  time: number;
  wind: number;
  radius: number;
  moisture: number;
  cloudBase: number;
  leanX: number;
  leanZ: number;
  sway: number;
  phase: number;
  dust: number;
  tip: number;
}
export interface VortexLifeInput {
  time: number;
  wind?: number;
  radius?: number;
  moisture?: number;
}
export interface VortexLifeKey {
  readonly time: number;
  readonly wind: number;
  readonly radius: number;
  readonly moisture: number;
}
export interface VortexWind extends Point3 { pressure: number }
export interface VortexModel {
  readonly track: readonly Readonly<Point2 & { time: number }>[];
  readonly keys: readonly VortexLifeKey[];
  readonly cloudBase: number;
  readonly seed: number;
  at(time: number, out?: Partial<VortexState>): VortexState;
  wind(x: number, y: number, z: number, time: number, out?: Partial<VortexWind>): VortexWind;
}
export interface VortexOptions {
  path?: readonly { time: number; x: number; z: number }[];
  life?: readonly VortexLifeInput[];
  groundAt?: GroundAt;
  cloudBase?: number;
  lean?: Point2;
  sway?: number;
  seed?: number;
}
export function createVortex(options?: VortexOptions): VortexModel;
export function createTornado(options: TornadoOptions): Promise<{
  readonly group: Group;
  readonly vortex: VortexModel;
  readonly state: VortexState;
  setTime(seconds: number): VortexState;
  update(camera: Camera, state: WeatherState, options?: {
    height?: number;
    air?: { color?: Color; density?: number };
  }): void;
  applyTo<T extends object>(state: T, position?: Point2 & { y?: number }, out?: Partial<T>): T & {
    vortex: { x: number; z: number; radius: number; time: number; rate: number; weight: number };
    windX?: number;
    windZ?: number;
  };
  wind(x: number, y: number, z: number, out?: Partial<VortexWind>): VortexWind;
  dispose(): void;
}>;

export interface SquallController {
  readonly count: number;
  advect(state: Pick<WeatherState, 'windX' | 'windZ'>, dt: number): void;
  attach(root: Object3D): void;
  update(camera: Camera, state: WeatherState, theme: string, quality: WeatherQuality,
    optics?: { height?: number; groundY?: number; focus?: number; aperture?: number; maxRadius?: number }): void;
  dispose(): void;
}
export type SquallRenderer = WebGLRenderer | WebGPURenderer | { domElement: { height: number } };
export function createSquall(renderer: SquallRenderer): Promise<SquallController>;

export interface PrecipitationReceiver {
  intercept(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, radius?: number, end?: number): boolean;
}
export interface PrecipitationStats {
  quality: WeatherQuality;
  budget: { rain: number; snow: number; impacts: number; radius: number; groundRadius: number };
  rain: number;
  snow: number;
  impacts: number;
  intercepted: number;
  received: number;
  groundSamples: number;
  roofSamples: number;
  rings: number;
  splashes: number;
  powder: number;
  draws: number;
}
export interface PrecipitationOptions {
  scene: Object3D;
  quality?: WeatherQuality;
  seed?: number;
  groundAt?: GroundAt;
  roofAt?: GroundAt;
  volume?: { radius?: number; above?: number; below?: number };
  exposure?: number;
  ringAt?: (x: number, z: number, radius: number) => boolean;
  receiver?: PrecipitationReceiver;
  rainDensity?: number;
  snowDensity?: number;
  dropDiameters?: readonly [number, number];
}
export interface PrecipitationOptics {
  height: number;
  maxRadius: number;
  focus: number;
  aperture: number;
  exposure?: number;
}
export function createPrecipitation(options: PrecipitationOptions): {
  readonly group: Group;
  readonly stats: PrecipitationStats;
  update(camera: Camera, weather: WeatherState, dt: number, optics?: PrecipitationOptics): PrecipitationStats;
  dispose(): void;
};

export interface LeafSurface {
  surface(u: number, v: number, out: Point3): void;
  area?: number;
  visibility?: number;
}
export interface LeafDrop extends Point3 {
  id: number;
  leaf: number;
  u: number;
  v: number;
  nx: number;
  ny: number;
  nz: number;
  radius: number;
  flying: boolean;
  vx: number;
  vy: number;
  vz: number;
  speed: number;
  pin: number;
  du: number;
  dv: number;
  slope: number;
  age: number;
  source: number;
  mx: number;
  my: number;
  mz: number;
  outlet: number;
}
export interface RunoffStats {
  count: number; attached: number; flying: number; time: number; spawned: number;
  merged: number; dripped: number; caught: number; landed: number; evaporated: number;
  escaped: number; overflow: number;
}
export interface RunoffWeather {
  rain?: number;
  windX?: number;
  windZ?: number;
  leafWater?: number;
  wetness?: number;
}
export function createLeafRunoff(options: {
  leaves: readonly LeafSurface[];
  seed?: number;
  capacity?: number;
  groundAt?: GroundAt;
  onImpact?: (drop: LeafDrop, leafIndex: number) => void;
  directRain?: boolean;
}): {
  readonly drops: LeafDrop[];
  readonly stats: RunoffStats;
  readonly count: number;
  reset(): void;
  addDrop(leaf: number, u: number, v: number, radius?: number): LeafDrop | null;
  intercept(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, radius?: number, end?: number): boolean;
  update(weather: RunoffWeather, dt: number): RunoffStats;
};

export interface AirProfile { x: number; y: number; z: number; w: number }
export function layerPath(distance: number, y0: number, y1: number, base: number, height: number): number;
export function airProfile(state: Pick<WeatherState, 'clouds' | 'fog' | 'rain' | 'snow'>, base?: number, out?: AirProfile): AirProfile;
export function transmission(profile: AirProfile, distance: number, y0: number, y1: number): number;
export const aerialPerspective: string;
export const airPerspective: string;
export const localAirGLSL: string;
export const rainSkinGLSL: string;
export const skyReflection: string;
export const shadowLookup: string;
export const airShafts: string;

export interface WeatherSignalSource {
  rain?: number; rainIntensity?: number;
  snow?: number; snowIntensity?: number;
  snowCover?: number; snowDepth?: number;
  wetness?: number;
  speed?: number; windSpeed?: number;
  windDir?: number; windDirection?: number;
  temperatureC?: number; temperature?: number;
}
export interface WorldSignals { set(name: string, value: number): void }
export function syncWorldSignals<T extends WorldSignals>(weatherState: WeatherSignalSource | null | undefined, signals: T): T;
export function syncWorldSignals(weatherState: WeatherSignalSource | null | undefined, signals: null): null;
export function syncWorldSignals(weatherState: WeatherSignalSource | null | undefined, signals: undefined): undefined;
export interface WeatherModuleContext {
  signals?: WorldSignals;
  eye?: ObserverPosition;
  [key: string]: unknown;
}
export interface WeatherModuleState {
  state?: WeatherSignalSource;
  update?(dt: number, context?: WeatherModuleContext): WeatherSignalSource | void;
  dispose?(): void;
}
export interface WeatherModuleOptions {
  id?: string;
  priority?: number;
  cadence?: number;
  createWeatherState?: (context?: WeatherModuleContext) => WeatherSignalSource | WeatherModuleState | WeatherController;
}
export interface WeatherModule {
  id: string;
  version: string;
  priority: number;
  cadence: number;
  writes: ('rainIntensity' | 'snowIntensity' | 'snowDepth' | 'wetness' | 'windSpeed' | 'windDir' | 'temperatureC')[];
  init(context?: WeatherModuleContext): void;
  update(dt: number, context?: WeatherModuleContext): void;
  dispose(): void;
}
export function createWeatherModule(options?: WeatherModuleOptions): WeatherModule;

export interface WeatherSoundControls {
  rain?: number; wind?: number; storm?: number; snow?: number; shelter?: number;
  drips?: number | null; gutter?: number | null; season?: Season | 'summer' | 'spring' | 'autumn' | 'winter';
  windPan?: number; gust?: number;
}
export interface WeatherSoundOptions {
  seed?: number;
  volume?: number;
  destination?: AudioNode;
  workletURL?: string | URL;
}
export interface WeatherSound {
  play(patch?: WeatherSoundControls): Promise<boolean>;
  update(patch?: WeatherSoundControls): void;
  thunder(options?: { distance?: number; pan?: number; strength?: number; at?: number }): number | null;
  lightning(flash: WeatherSoundFlash, observer?: Partial<Point3>, right?: Partial<Point3>): number | null;
  stop(): void;
  flush(): Promise<boolean>;
  mute(value?: boolean): void;
  setVolume(value: number): void;
  dispose(): void;
  readonly playing: boolean;
  readonly muted: boolean;
  readonly volume: number;
}
export interface WeatherSoundFlash extends Point2 {
  y?: number;
  strength?: number;
}
export function createWeatherSound(context: BaseAudioContext, options?: WeatherSoundOptions): WeatherSound;
