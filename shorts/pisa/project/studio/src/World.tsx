import * as THREE from "three";
import React, { useMemo } from "react";
import { toon, INK } from "./toon";

// Piazza: lawn, paths, the cathedral and baptistery behind, city wall, hills. Tower stands at the origin.
export const SkyDome: React.FC<{ top: string; bottom: string }> = ({ top, bottom }) => {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: { top: { value: new THREE.Color(top) }, bottom: { value: new THREE.Color(bottom) } },
        vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ",
        fragmentShader: "uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6+0.1,0.0,1.0); gl_FragColor = vec4(mix(bottom, top, h),1.0);} ",
      }),
    []
  );
  mat.uniforms.top.value.set(top);
  mat.uniforms.bottom.value.set(bottom);
  return (
    <mesh material={mat} renderOrder={-1}>
      <sphereGeometry args={[1500, 32, 16]} />
    </mesh>
  );
};

const Box: React.FC<{ p: [number, number, number]; s: [number, number, number]; c: string; ink?: boolean; r?: number }> = ({ p, s, c, ink = true, r = 0 }) => (
  <group position={p} rotation={[0, r, 0]}>
    <mesh castShadow receiveShadow material={toon(c)}>
      <boxGeometry args={s} />
    </mesh>
    {ink && (
      <mesh material={INK}>
        <boxGeometry args={[s[0] + 0.25, s[1] + 0.25, s[2] + 0.25]} />
      </mesh>
    )}
  </group>
);

const Gable: React.FC<{ p: [number, number, number]; w: number; l: number; h: number; c: string }> = ({ p, w, l, h, c }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false });
    g.translate(0, 0, -l / 2);
    g.rotateY(Math.PI / 2);
    return g;
  }, [w, l, h]);
  return (
    <mesh position={p} geometry={geo} material={toon(c)} castShadow />
  );
};

export const Piazza: React.FC = () => {
  const grass = useMemo(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const c = cv.getContext("2d")!;
    c.fillStyle = "#7fb24a"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { c.fillStyle = Math.random() < 0.5 ? "#8cc152" : "#6fa03e"; c.fillRect(Math.random() * 256, Math.random() * 256, 3, 5); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(60, 60); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshToonMaterial({ map: t });
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={grass}>
        <planeGeometry args={[1400, 1400]} />
      </mesh>
      {/* paths (2 cm above the lawn) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow material={toon("#e6dcc5")}>
        <circleGeometry args={[14, 48]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-60, 0.03, 22]} receiveShadow material={toon("#e6dcc5")}>
        <planeGeometry args={[150, 8]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.03, 40]} receiveShadow material={toon("#e6dcc5")}>
        <planeGeometry args={[40, 6]} />
      </mesh>
      {/* cathedral */}
      <group position={[-75, 0, -12]}>
        <Box p={[0, 13, 0]} s={[90, 26, 26]} c="#f3ead8" />
        <Gable p={[0, 26, 0]} w={26} l={90} h={8} c="#c46a45" />
        <Box p={[0, 10, 0]} s={[30, 20, 60]} c="#efe5d0" />
        <Gable p={[0, 20, 0]} w={0.01} l={1} h={1} c="#c46a45" />
        <mesh position={[0, 34, 0]} material={toon("#c46a45")} castShadow>
          <sphereGeometry args={[9, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <Box p={[0, 28, 0]} s={[16, 8, 16]} c="#efe5d0" />
        {/* facade stripes */}
        {[6, 11, 16, 21].map((y) => (
          <Box key={y} p={[45.2, y, 0]} s={[0.4, 0.8, 26]} c="#cfc2a6" ink={false} />
        ))}
      </group>
      {/* baptistery */}
      <group position={[-175, 0, -10]}>
        <mesh position={[0, 12, 0]} material={toon("#f3ead8")} castShadow><cylinderGeometry args={[17, 17, 24, 40]} /></mesh>
        <mesh position={[0, 24, 0]} material={toon("#c9b89a")} castShadow><coneGeometry args={[18, 16, 40]} /></mesh>
      </group>
      {/* city wall and roofs */}
      <Box p={[-40, 5, -70]} s={[400, 10, 3]} c="#c7a27c" />
      {Array.from({ length: 14 }, (_, i) => (
        <group key={i}>
          <Box p={[-220 + i * 34, 8 + (i % 3) * 3, -95]} s={[26, 16 + (i % 3) * 6, 18]} c={["#e8c79a", "#e3b07f", "#f0d7ad"][i % 3]} />
          <Gable p={[-220 + i * 34, 16 + (i % 3) * 3 + (i % 3) * 3, -95]} w={18} l={26} h={6} c="#b8573a" />
        </group>
      ))}
      {/* hills */}
      {[[-300, -420, 160], [60, -480, 220], [380, -430, 180]].map(([x, z, r], i) => (
        <mesh key={i} position={[x, -r * 0.65, z]} material={toon("#8aa86a")}>
          <sphereGeometry args={[r, 24, 16]} />
        </mesh>
      ))}
      {/* trees */}
      {Array.from({ length: 10 }, (_, i) => {
        const x = 40 + (i % 5) * 14, z = -30 + Math.floor(i / 5) * 18;
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 2, 0]} material={toon("#6b4a2f")}><cylinderGeometry args={[0.5, 0.6, 4, 8]} /></mesh>
            <mesh position={[0, 6.5, 0]} material={toon("#4f8a3a")} castShadow><sphereGeometry args={[4, 12, 10]} /></mesh>
          </group>
        );
      })}
    </group>
  );
};

/** cutaway slab of earth used for the "under the ground" shots, centred at (SX,0,0) */
export const SX = 400;
export const Section: React.FC<{ sinkN: number }> = ({ sinkN }) => {
  const layers: [number, number, string][] = [
    [0, 1.2, "#7fb24a"],
    [-1.2, 4, "#c9a46b"],
    [-5.2, 7, "#7b5a3a"],
    [-12.2, 6, "#5f6b78"],
    [-18.2, 8, "#8b7d68"],
  ];
  return (
    <group position={[SX, 0, 0]}>
      {layers.map(([y, h, c], i) => (
        <Box key={i} p={[0, y - h / 2, 0]} s={[80, h, 24]} c={c} ink={i === 0} />
      ))}
      {/* the mud lumps: soft wet blobs drawn on the cut face */}
      {Array.from({ length: 22 }, (_, i) => (
        <mesh key={i} position={[-36 + ((i * 37) % 72), -6 - ((i * 13) % 5), 12.05]} material={toon("#5d422b")}>
          <circleGeometry args={[0.4 + ((i * 7) % 5) * 0.12, 10]} />
        </mesh>
      ))}
      {/* settlement under the north (high, -x) side: a darker wedge that grows */}
      {sinkN > 0 && (
        <mesh position={[-7, -0.6 - sinkN * 0.3, 12.06]} material={toon("#3e2b1c")}>
          <planeGeometry args={[9, 0.6 + sinkN * 0.6]} />
        </mesh>
      )}
    </group>
  );
};
