import * as THREE from "three";

let grad: THREE.DataTexture | null = null;
export const gradientMap = () => {
  if (grad) return grad;
  const d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  grad.minFilter = THREE.NearestFilter;
  grad.magFilter = THREE.NearestFilter;
  grad.needsUpdate = true;
  return grad;
};

const cache = new Map<string, THREE.Material>();
export const toon = (color: string, opts: { emissive?: string; side?: THREE.Side } = {}) => {
  const k = color + (opts.emissive ?? "") + (opts.side ?? "");
  if (!cache.has(k))
    cache.set(k, new THREE.MeshToonMaterial({ color, gradientMap: gradientMap(), emissive: opts.emissive ?? "#000000", side: opts.side ?? THREE.FrontSide }));
  return cache.get(k)!;
};
export const INK = new THREE.MeshBasicMaterial({ color: "#2a1d18", side: THREE.BackSide });
