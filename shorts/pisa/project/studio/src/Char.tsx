import * as THREE from "three";
import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";

// 2D cutout characters standing in the 3D world. Parts are canvas-drawn cards with a thick ink outline.
export type Kind = "engineer" | "worker" | "official" | "tourist1" | "tourist2" | "tourist3";
const LOOK: Record<Kind, { shirt: string; pants: string; skin: string; hat: "hard" | "cap" | "none" | "hairF"; hatC: string; tie?: string }> = {
  engineer: { shirt: "#f2f2ea", pants: "#3d4a63", skin: "#f1c6a0", hat: "hard", hatC: "#f4f4f4", tie: "#2d5fb0" },
  worker: { shirt: "#e3772f", pants: "#2f3a52", skin: "#d9a27c", hat: "hard", hatC: "#f5c432" },
  official: { shirt: "#5a5f6e", pants: "#3a3d48", skin: "#efc09b", hat: "none", hatC: "#000", tie: "#a8322a" },
  tourist1: { shirt: "#e84f6a", pants: "#3c6fb6", skin: "#f3cfae", hat: "cap", hatC: "#2ea36b" },
  tourist2: { shirt: "#f4d23c", pants: "#57704a", skin: "#b9805c", hat: "hairF", hatC: "#3b2416" },
  tourist3: { shirt: "#4bb6c9", pants: "#e9e2cf", skin: "#e8b48c", hat: "none", hatC: "#000" },
};
const INKC = "#2a1d18";
const tex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const c = cv.getContext("2d")!;
  c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = INKC;
  draw(c);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
};
const rr = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath(); c.roundRect(x, y, w, h, r);
};

type Parts = { head: THREE.Texture; headBlink: THREE.Texture; headShock: THREE.Texture; body: THREE.Texture; arm: THREE.Texture; legs: THREE.Texture };
const partsCache = new Map<Kind, Parts>();
const parts = (k: Kind): Parts => {
  if (partsCache.has(k)) return partsCache.get(k)!;
  const L = LOOK[k];
  const head = (mode: "open" | "blink" | "shock") =>
    tex(256, 256, (c) => {
      c.lineWidth = 12;
      // hair back
      if (L.hat === "hairF") { c.fillStyle = L.hatC; c.beginPath(); c.ellipse(128, 120, 104, 100, 0, 0, Math.PI * 2); c.fill(); c.stroke(); }
      // ears
      c.fillStyle = L.skin;
      for (const x of [34, 222]) { c.beginPath(); c.ellipse(x, 150, 20, 26, 0, 0, Math.PI * 2); c.fill(); c.stroke(); }
      // face
      c.beginPath(); c.ellipse(128, 146, 92, 86, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      // eyes
      const ey = 140;
      for (const x of [96, 160]) {
        if (mode === "blink") { c.beginPath(); c.moveTo(x - 16, ey); c.lineTo(x + 16, ey); c.lineWidth = 8; c.stroke(); continue; }
        const r = mode === "shock" ? 22 : 17;
        c.fillStyle = "#fff"; c.lineWidth = 6; c.beginPath(); c.ellipse(x, ey, r, r * 1.15, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = INKC; c.beginPath(); c.arc(x + 2, ey + 2, mode === "shock" ? 6 : 9, 0, Math.PI * 2); c.fill();
      }
      // brows
      c.lineWidth = 8;
      for (const [x, s] of [[96, 1], [160, -1]] as const) { c.beginPath(); c.moveTo(x - 18, ey - 34 - (mode === "shock" ? 10 : 0)); c.lineTo(x + 18, ey - 34 - s * 4 - (mode === "shock" ? 10 : 0)); c.stroke(); }
      // nose + mouth
      c.fillStyle = "#e39a7a"; c.lineWidth = 5; c.beginPath(); c.ellipse(128, 170, 13, 10, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.lineWidth = 7;
      if (mode === "shock") { c.fillStyle = "#5a1e1e"; c.beginPath(); c.ellipse(128, 205, 16, 20, 0, 0, Math.PI * 2); c.fill(); c.stroke(); }
      else { c.beginPath(); c.arc(128, 188, 24, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); }
      // hats
      c.lineWidth = 12;
      if (L.hat === "hard") {
        c.fillStyle = L.hatC; c.beginPath(); c.ellipse(128, 84, 96, 66, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        rr(c, 20, 76, 216, 22, 10); c.fill(); c.stroke();
      } else if (L.hat === "cap") {
        c.fillStyle = L.hatC; c.beginPath(); c.ellipse(128, 92, 90, 56, 0, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
        rr(c, 120, 82, 120, 20, 10); c.fill(); c.stroke();
      } else if (L.hat === "hairF") {
        c.fillStyle = L.hatC; c.beginPath(); c.ellipse(128, 82, 90, 46, 0, Math.PI, 0); c.closePath(); c.fill();
      } else if (k === "official") {
        c.fillStyle = "#6b5a4a"; c.beginPath(); c.ellipse(128, 76, 80, 26, 0, Math.PI, 0); c.fill();
      }
    });
  const p: Parts = {
    head: head("open"), headBlink: head("blink"), headShock: head("shock"),
    body: tex(192, 224, (c) => {
      c.lineWidth = 12; c.fillStyle = L.shirt;
      c.beginPath(); c.moveTo(30, 30); c.quadraticCurveTo(96, 8, 162, 30); c.lineTo(176, 210); c.lineTo(16, 210); c.closePath(); c.fill(); c.stroke();
      if (L.tie) { c.fillStyle = L.tie; c.lineWidth = 6; c.beginPath(); c.moveTo(96, 26); c.lineTo(110, 50); c.lineTo(100, 150); c.lineTo(92, 150); c.lineTo(82, 50); c.closePath(); c.fill(); c.stroke(); }
      if (k === "worker") { c.fillStyle = "#f6f06a"; for (const y of [96, 150]) { c.fillRect(22, y, 148, 14); } }
    }),
    arm: tex(64, 192, (c) => {
      c.lineWidth = 10; c.fillStyle = L.shirt; rr(c, 10, 6, 44, 130, 20); c.fill(); c.stroke();
      c.fillStyle = L.skin; c.beginPath(); c.arc(32, 158, 24, 0, Math.PI * 2); c.fill(); c.stroke();
    }),
    legs: tex(192, 192, (c) => {
      c.lineWidth = 12; c.fillStyle = L.pants;
      rr(c, 34, 6, 54, 150, 16); c.fill(); c.stroke();
      rr(c, 104, 6, 54, 150, 16); c.fill(); c.stroke();
      c.fillStyle = "#3a2a22";
      rr(c, 22, 148, 74, 36, 16); c.fill(); c.stroke();
      rr(c, 96, 148, 74, 36, 16); c.fill(); c.stroke();
    }),
  };
  partsCache.set(k, p);
  return p;
};

const mat = (t: THREE.Texture) => new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });

export type Pose = {
  armL?: number; armR?: number; // radians, 0 = hanging, PI = straight up; positive = outward
  shock?: boolean;
  bob?: number;
  lean?: number;
  tool?: "shovel" | "drill" | "bucket" | "key" | null;
};

/** one character. `f` drives idle motion so nobody is ever frozen. */
export const Char: React.FC<{ kind: Kind; pos: [number, number, number]; f: number; pose?: Pose; flip?: boolean; scale?: number; seed?: number }> = ({
  kind, pos, f, pose = {}, flip = false, scale = 1, seed = 0,
}) => {
  const P = parts(kind);
  const camera = useThree((s) => s.camera);
  const m = useMemo(() => ({ head: mat(P.head), blink: mat(P.headBlink), shock: mat(P.headShock), body: mat(P.body), arm: mat(P.arm), legs: mat(P.legs) }), [kind]);
  // billboard around Y toward the camera
  const yaw = Math.atan2(camera.position.x - pos[0], camera.position.z - pos[2]);
  const ph = f / 9 + seed * 1.7;
  const breathe = Math.sin(ph * 0.5) * 0.015;
  const bob = (pose.bob ?? 0) + breathe;
  const blinking = (f + seed * 37) % 97 < 4;
  const headMat = pose.shock ? m.shock : blinking ? m.blink : m.head;
  const sway = Math.sin(ph * 0.6) * 0.06;
  const aL = (pose.armL ?? 0.12) + sway;
  const aR = (pose.armR ?? 0.12) - sway;
  const sx = flip ? -1 : 1;
  return (
    <group position={pos} rotation={[0, yaw, 0]} scale={[scale * sx, scale, scale]}>
      <group rotation={[0, 0, pose.lean ?? 0]}>
        <mesh position={[0, 0.42, 0]} material={m.legs}>
          <planeGeometry args={[0.6, 0.62]} />
        </mesh>
        <group position={[0, bob, 0]}>
          <mesh position={[0, 1.12, 0.01]} material={m.body}>
            <planeGeometry args={[0.72, 0.84]} />
          </mesh>
          {/* arms pivot at shoulders */}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.34, 1.44, s > 0 ? 0.03 : -0.005]} rotation={[0, 0, s * (s > 0 ? aR : aL)]}>
              <mesh position={[0, -0.3, 0]} material={m.arm}>
                <planeGeometry args={[0.2, 0.62]} />
              </mesh>
              {s > 0 && pose.tool && <Tool kind={pose.tool} />}
            </group>
          ))}
          <mesh position={[0, 1.82, 0.04]} rotation={[0, 0, Math.sin(ph * 0.4) * 0.04]} material={headMat}>
            <planeGeometry args={[0.82, 0.82]} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

const Tool: React.FC<{ kind: string }> = ({ kind }) => {
  if (kind === "shovel")
    return (
      <group position={[0, -0.58, 0.02]}>
        <mesh position={[0, -0.25, 0]} material={new THREE.MeshBasicMaterial({ color: "#8a5a32" })}><planeGeometry args={[0.07, 1.3]} /></mesh>
        <mesh position={[0, -0.95, 0]} material={new THREE.MeshBasicMaterial({ color: "#9aa3ad" })}><planeGeometry args={[0.3, 0.36]} /></mesh>
      </group>
    );
  if (kind === "bucket")
    return (
      <mesh position={[0, -0.75, 0.02]} material={new THREE.MeshBasicMaterial({ color: "#6d7c8c" })}><planeGeometry args={[0.36, 0.34]} /></mesh>
    );
  if (kind === "key")
    return <mesh position={[0, -0.66, 0.02]} material={new THREE.MeshBasicMaterial({ color: "#d9b23a" })}><planeGeometry args={[0.1, 0.24]} /></mesh>;
  return (
    <group position={[0, -0.62, 0.02]}>
      <mesh material={new THREE.MeshBasicMaterial({ color: "#c8382c" })}><planeGeometry args={[0.36, 0.22]} /></mesh>
      <mesh position={[0, -0.32, 0]} material={new THREE.MeshBasicMaterial({ color: "#9aa3ad" })}><planeGeometry args={[0.06, 0.5]} /></mesh>
    </group>
  );
};
