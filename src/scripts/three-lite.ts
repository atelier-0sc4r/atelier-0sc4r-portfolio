// CD の塔で使う three の部品だけを名前付きで取り出す（tree-shaking のため）
export {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  CanvasTexture,
  SRGBColorSpace,
  MeshBasicMaterial,
  LineBasicMaterial,
  PlaneGeometry,
  EdgesGeometry,
  BoxGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  LineSegments,
  AdditiveBlending,
  Raycaster,
  Vector2,
} from 'three';
export type { Material } from 'three';
