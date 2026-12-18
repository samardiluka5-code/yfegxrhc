import * as THREE from "three";
import React, { useMemo } from "react";
import { toon, INK } from "./toon";

// The tower: base drum, six open galleries, belfry. Origin at the foundation centre; it leans toward +x.
export const BASE_R = 7.8;
const LEVELS = [
  // y0, height, core radius, column ring radius, columns
  { y: 0, h: 11, core: 7.8, ring: 7.95, n: 15 },
  ...Array.from({ length: 6 }, (_, i) => ({ y: 11 + i * 6.2, h: 6.2, core: 6.3, ring: 7.4, n: 30 })),
  { y: 48.2, h: 7.0, core: 4.4, ring: 5.1, n: 12 },
];
export const TOWER_H = 55.2;

const Columns: React.FC<{ y: number; h: number; ring: number; n: number; r: number }> = ({ y, h, ring, n, r }) => {
  const mesh = useMemo(() => {
    const g = new THREE.CylinderGeometry(r, r, h, 7);
    const m = new THREE.InstancedMesh(g, toon("#fbf6ea"), n);
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      o.position.set(Math.cos(a) * ring, y + h / 2, Math.sin(a) * ring);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.castShadow = true;
    return m;
  }, [y, h, ring, n, r]);
  return <primitive object={mesh} />;
};

const Drum: React.FC<{ r: number; h: number; y: number; color: string; ink?: number }> = ({ r, h, y, color, ink = 0.12 }) => (
  <group position={[0, y + h / 2, 0]}>
    <mesh castShadow receiveShadow material={toon(color)}>
      <cylinderGeometry args={[r, r, h, 48]} />
    </mesh>
    {ink > 0 && (
      <mesh material={INK}>
        <cylinderGeometry args={[r + ink, r + ink, h + ink * 0.6, 48]} />
      </mesh>
    )}
  </group>
);

export const Tower: React.FC<{
  tilt: number;
  door?: "open" | "chained" | "closed";
  plumb?: number; // 0..1 visibility of the plumb line from the top
  sink?: number;
}> = ({ tilt, door = "closed", plumb = 0, sink = 0 }) => {
  const rad = (-tilt * Math.PI) / 180; // lean to +x
  return (
    <group position={[0, -sink - Math.sin((tilt * Math.PI) / 180) * BASE_R * 0.9, 0]}>
      <group rotation={[0, 0, rad]}>
        {/* foundation ring, mostly underground */}
        <Drum r={10} h={3} y={-3} color="#8d826f" ink={0} />
        {LEVELS.map((L, i) => (
          <group key={i}>
            {/* floor slab / cornice */}
            <Drum r={L.ring + 0.45} h={0.55} y={L.y + L.h - 0.55} color="#f3ead6" ink={0.1} />
            {i > 0 && <Drum r={L.ring + 0.3} h={0.4} y={L.y} color="#e9dfc8" ink={0.08} />}
            {/* core wall: darker so galleries read */}
            <Drum r={L.core} h={L.h} y={L.y} color={i === 0 ? "#efe5cf" : "#b8a98c"} ink={i === 0 ? 0.14 : 0} />
            {/* columns */}
            <Columns y={L.y + (i > 0 ? 0.4 : 0.3)} h={L.h - (i > 0 ? 0.95 : 1.6)} ring={L.ring} n={L.n} r={i === 0 ? 0.42 : 0.26} />
            {/* arches band: a darker ring just under the cornice */}
            <Drum r={L.ring + 0.12} h={0.5} y={L.y + L.h - 1.15} color="#ddd1b6" ink={0} />
          </group>
        ))}
        {/* belfry roof */}
        <Drum r={5.4} h={0.6} y={TOWER_H} color="#e7dcc4" ink={0.1} />
        <mesh position={[0, TOWER_H + 1.2, 0]} material={toon("#c9bba0")} castShadow>
          <cylinderGeometry args={[2.2, 2.6, 1.2, 24]} />
        </mesh>
        {/* door on the +z face of the base */}
        <group position={[0, 0, BASE_R + 0.06]}>
          <mesh position={[0, 2.1, 0]} material={toon("#3a2a22")}>
            <planeGeometry args={[2.6, 4.2]} />
          </mesh>
          <mesh position={[0, 4.2, 0]} material={toon("#3a2a22")}>
            <circleGeometry args={[1.3, 24, 0, Math.PI]} />
          </mesh>
          {/* two leaves */}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 1.3, 0, 0.02]} rotation={[0, door === "open" ? s * 1.6 : 0, 0]}>
              <mesh position={[-s * 0.65, 2.1, 0]} material={toon("#7a4b2c", { side: THREE.DoubleSide })}>
                <planeGeometry args={[1.28, 4.2]} />
              </mesh>
              {[1.0, 3.2].map((y) => (
                <mesh key={y} position={[-s * 0.65, y, 0.03]} material={toon("#2b2b2b")}>
                  <planeGeometry args={[1.2, 0.12]} />
                </mesh>
              ))}
            </group>
          ))}
          {door === "chained" && (
            <group position={[0, 2.2, 0.15]}>
              {Array.from({ length: 9 }, (_, i) => (
                <mesh key={i} position={[(i - 4) * 0.28, Math.abs(i - 4) * -0.03, 0]} rotation={[i % 2 ? Math.PI / 2 : 0, 0, Math.PI / 2]} material={toon("#9a9a9a")}>
                  <torusGeometry args={[0.13, 0.04, 6, 12]} />
                </mesh>
              ))}
              <mesh position={[0, -0.45, 0.05]} material={toon("#c8a23a")}>
                <boxGeometry args={[0.45, 0.5, 0.15]} />
              </mesh>
            </group>
          )}
        </group>
      </group>
      {plumb > 0 && <Plumb tilt={tilt} a={plumb} />}
    </group>
  );
};

// a weight on a string hanging straight down from the top centre, plus a stake at the base centre
const Plumb: React.FC<{ tilt: number; a: number }> = ({ tilt, a }) => {
  const rad = (tilt * Math.PI) / 180;
  const topX = Math.sin(rad) * TOWER_H;
  const topY = Math.cos(rad) * TOWER_H;
  const len = (topY - 1.5) * a;
  return (
    <group>
      <mesh position={[topX, topY - len / 2, 6]} material={toon("#d33b2d")}>
        <cylinderGeometry args={[0.12, 0.12, len, 6]} />
      </mesh>
      <mesh position={[topX, topY - len - 0.6, 6]} material={toon("#d33b2d")}>
        <coneGeometry args={[0.7, 1.4, 12]} />
      </mesh>
      {/* stake at the base centre */}
      <mesh position={[0, 0.8, 6]} material={toon("#2f6fd1")}>
        <cylinderGeometry args={[0.25, 0.25, 1.6, 8]} />
      </mesh>
      {/* the gap between them, as a bright rope on the ground */}
      {a > 0.95 && (
        <mesh position={[topX / 2, 0.15, 6]} rotation={[0, 0, Math.PI / 2]} material={toon("#ffd23f")}>
          <cylinderGeometry args={[0.18, 0.18, topX, 6]} />
        </mesh>
      )}
    </group>
  );
};
