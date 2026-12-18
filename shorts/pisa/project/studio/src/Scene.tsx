import * as THREE from "three";
import React from "react";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame } from "remotion";
import { S, W, TOTAL, lineAt, tiltAt, shakeAt, easeOut, easeInOut, smooth, lerp, clamp01 } from "./timeline";
import { Tower, BASE_R } from "./Tower";
import { Piazza, SkyDome, Section, SX } from "./World";
import { Char } from "./Char";
import { toon } from "./toon";

type V = [number, number, number];
type Shot = { from: V; to: V; lookA: V; lookB?: V; fov?: number; fovB?: number; ease?: (u: number) => number; light?: "day" | "dusk" | "night" };

// one entry per narration line (0-based); the camera glides from `from` to `to` over the line
export const SHOTS: Shot[] = [
  /*0 hook*/ { from: [-6, 0.6, 15], to: [-3, 1.0, 19], lookA: [-10, 2.6, 4], lookB: [-6, 13, 0], fov: 55 },
  /*1 reveal*/ { from: [70, 14, 120], to: [36, 22, 104], lookA: [-25, 22, -5], lookB: [-5, 26, 0], fov: 42 },
  /*2 mud*/ { from: [SX, 6, 78], to: [SX, -3, 58], lookA: [SX, 4, 0], lookB: [SX, -6, 0], fov: 45 },
  /*3 1990*/ { from: [6, 26, 100], to: [6, 28, 88], lookA: [3, 27, 0], fov: 42 },
  /*4 lock*/ { from: [2.5, 1.8, 19], to: [1.2, 1.7, 15.5], lookA: [0, 2.0, 8], lookB: [0, 3.0, 8], fov: 45, light: "dusk" },
  /*5 tried*/ { from: [-4, 2, 34], to: [2, 2.2, 31], lookA: [0, 4.5, 0], fov: 48 },
  /*6 1838*/ { from: [34, 30, 44], to: [18, 26, 40], lookA: [0, 2, 0], lookB: [0, 8, 0], fov: 45 },
  /*7 1934*/ { from: [28, 3, 40], to: [22, 4, 36], lookA: [6, 4, 0], lookB: [4, 9, 0], fov: 48 },
  /*8 1993*/ { from: [-40, 7, 32], to: [-30, 9, 28], lookA: [-10, 3, 0], lookB: [-8, 12, 0], fov: 45 },
  /*9 1995*/ { from: [20, 10, 42], to: [12, 8, 36], lookA: [0, 0, 6], fov: 46 },
  /*10 night*/ { from: [8, 24, 96], to: [6, 26, 84], lookA: [4, 26, 0], fov: 44, light: "night" },
  /*11 idea*/ { from: [-5.2, 1.5, 27.2], to: [-5.6, 1.5, 26.0], lookA: [-6.2, 1.1, 20], fov: 42 },
  /*12 take*/ { from: [-2, 2.2, 29], to: [-3, 2.0, 27.5], lookA: [-6, 0.2, 19], fov: 48 },
  /*13 high*/ { from: [0, 22, 46], to: [-6, 18, 40], lookA: [0, 2, 6], lookB: [-8, 2, 6], fov: 48 },
  /*14 drills*/ { from: [SX - 8, 3, 62], to: [SX - 10, 1, 50], lookA: [SX - 8, -1, 0], lookB: [SX - 10, -3, 0], fov: 46 },
  /*15 settles*/ { from: [SX - 8, 1, 50], to: [SX - 6, 2, 46], lookA: [SX - 6, -1, 0], fov: 46 },
  /*16 back*/ { from: [8, 26, 96], to: [8, 27, 90], lookA: [3, 27, 0], fov: 42 },
  /*17 seventy*/ { from: [-34, 6, 44], to: [-22, 12, 52], lookA: [-12, 3, 4], lookB: [-2, 20, 0], fov: 46 },
  /*18 2001*/ { from: [6, 2.0, 27], to: [2, 1.8, 21], lookA: [0, 3.2, 8], fov: 46 },
  /*19 stop*/ { from: [-2, 1.6, 31], to: [-3.5, 1.5, 29], lookA: [-6, 1.6, 21], lookB: [-6, 2.6, 21], fov: 44 },
  /*20 punch*/ { from: [22, 1.4, 80], to: [21, 1.4, 78], lookA: [4, 22, 0], fov: 44 },
];

const LIGHTS = {
  day: { sky: ["#6fb4e8", "#fde8c4"], sun: "#fff1d6", sunI: 2.4, hemi: 1.15, fog: "#f6e2c2", pos: [60, 90, 70] },
  dusk: { sky: ["#3a4f8f", "#f29b6b"], sun: "#ffb27a", sunI: 1.8, hemi: 0.75, fog: "#d99a7f", pos: [90, 30, 40] },
  night: { sky: ["#0b1430", "#2b3a68"], sun: "#9fb8ff", sunI: 0.9, hemi: 0.4, fog: "#1c2848", pos: [-40, 80, 60] },
};

const v = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

const CameraRig: React.FC<{ f: number }> = ({ f }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const i = lineAt(f);
  const sh = SHOTS[i];
  const a = S(i) - 2, b = (i + 1 < SHOTS.length ? S(i + 1) - 2 : TOTAL);
  const u = (sh.ease ?? easeOut)((f - a) / Math.max(1, b - a));
  const p = v(sh.from, sh.to, u);
  const l = v(sh.lookA, sh.lookB ?? sh.lookA, easeInOut((f - a) / Math.max(1, b - a)));
  const k = shakeAt(f);
  const n = (s: number) => Math.sin(f * s) * k;
  camera.position.set(p[0] + n(2.3), p[1] + n(3.1) * 0.6, p[2]);
  camera.lookAt(l[0] + n(1.7), l[1] + n(2.9), l[2]);
  camera.fov = sh.fov ?? 42;
  camera.near = 0.15;
  camera.far = 3000;
  camera.updateProjectionMatrix();
  return null;
};

// dirt clods thrown by a shovel: each lives 18 frames on a parabola
const Clods: React.FC<{ f: number; at: V; every: number; dir: number; color?: string; from: number; to: number }> = ({ f, at, every, dir, color = "#6a4a2e", from, to }) => {
  if (f < from || f > to) return null;
  const out: JSX.Element[] = [];
  for (let k = 0; k < 4; k++) {
    const t0 = Math.floor((f - from) / every) * every + from - k * every;
    const age = f - t0;
    if (age < 0 || age > 18 || t0 < from) continue;
    for (let j = 0; j < 3; j++) {
      const tt = age / 30;
      out.push(
        <mesh key={k * 10 + j} position={[at[0] + dir * (1.2 + j * 0.4) * tt * 3, at[1] + 4.5 * tt - 9.8 * tt * tt + 0.3 * j, at[2] + (j - 1) * 0.3]} material={toon(color)}>
          <sphereGeometry args={[0.13 + j * 0.04, 6, 5]} />
        </mesh>
      );
    }
  }
  return <>{out}</>;
};

export const Scene: React.FC = () => {
  const f = useCurrentFrame();
  const i = lineAt(f);
  const L = LIGHTS[SHOTS[i].light ?? "day"];
  const tilt = tiltAt(f);
  const inSection = i === 2 || i === 14 || i === 15;
  const loc = (n: number) => i === n;
  const dig = (period: number, ph = 0) => Math.sin(((f + ph) / period) * Math.PI * 2);

  // ---------------- per-line props ----------------
  const plumb = loc(3) ? easeOut((f - S(3) - 6) / 30) : loc(17) ? easeOut((f - W(17, "top")) / 24) : loc(16) ? 1 : 0;
  const door = loc(4) && f >= W(4, "doors") ? "chained" : loc(18) && f < W(18, "open") ? "chained" : loc(18) ? "open" : loc(5) || (i >= 6 && i <= 13) ? "chained" : "closed";
  const trench = i >= 6 && i <= 7 ? smooth((f - S(6)) / 30) : 0;
  const leadN = loc(8) ? Math.floor(clamp01((f - W(8, "stack")) / (S(9) - W(8, "stack") - 10)) * 12.99) : i > 8 && i < 18 && i !== 10 ? 12 : 0;
  const frost = loc(9) || loc(10) ? smooth((f - W(9, "freeze")) / 40) : 0;
  const mixer = loc(7);
  const sinkN = i === 15 ? smooth((f - S(15)) / (S(16) - S(15))) : i === 14 ? 0 : 0;
  const buckets = loc(17) ? Math.floor(clamp01((f - S(17)) / 50) * 9) : loc(18) || loc(19) ? 9 : 0;

  return (
    <>
      <CameraRig f={f} />
      <SkyDome top={L.sky[0]} bottom={L.sky[1]} />
      <fog attach="fog" args={[L.fog, 160, 900]} />
      <hemisphereLight args={[L.sky[0], "#8a7a5a", L.hemi]} />
      <directionalLight
        castShadow
        position={inSection ? [SX + 40, 60, 80] : (L.pos as V)}
        target-position={inSection ? [SX, 0, 0] : [0, 0, 0]}
        intensity={L.sunI}
        color={L.sun}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
        shadow-camera-far={400}
        shadow-bias={-0.0005}
      />
      <ambientLight intensity={0.25} />

      {!inSection && (
        <>
          <Piazza />
          <Tower tilt={tilt} door={door as any} plumb={plumb} />
          {/* 1838 walkway trench */}
          {trench > 0 && (
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} material={toon("#5b4030")}>
              <ringGeometry args={[BASE_R + 0.6, BASE_R + 0.6 + 4 * trench, 48]} />
            </mesh>
          )}
          {/* 1934 concrete: pipes running into the ground and a turning mixer */}
          {mixer && (
            <group position={[14, 0, 12]}>
              <mesh position={[0, 2.2, 0]} rotation={[0, 0, Math.PI / 2.4 + f * 0.0]} material={toon("#8a8f96")}>
                <cylinderGeometry args={[1.6, 2.2, 3.4, 16]} />
              </mesh>
              <mesh position={[0, 2.2, 0]} rotation={[f * 0.25, 0, Math.PI / 2.4]} material={toon("#d65d2e")}>
                <torusGeometry args={[1.9, 0.18, 6, 16]} />
              </mesh>
              <mesh position={[-4, 0.5, -3]} rotation={[0, 0.6, Math.PI / 2]} material={toon("#4a4f57")}>
                <cylinderGeometry args={[0.35, 0.35, 9, 8]} />
              </mesh>
              <mesh position={[0, 0.4, 0]} material={toon("#6a6a6a")}><boxGeometry args={[4, 0.8, 2.5]} /></mesh>
            </group>
          )}
          {/* 1993 lead ingots stacked on the north (-x) side */}
          {Array.from({ length: leadN }, (_, k) => {
            const row = Math.floor(k / 4), col = k % 4;
            const a = Math.PI + (col - 1.5) * 0.22;
            const r = BASE_R + 1.8;
            const drop = loc(8) ? Math.max(0, 1 - (f - (W(8, "stack") + k * ((S(9) - W(8, "stack") - 10) / 13))) / 6) : 0;
            return (
              <mesh key={k} position={[Math.cos(a) * r, 0.6 + row * 1.2 + drop * 6, Math.sin(a) * r]} rotation={[0, -a, 0]} material={toon("#6d7480")} castShadow>
                <boxGeometry args={[2.2, 1.15, 3.2]} />
              </mesh>
            );
          })}
          {/* 1995 frost and vapour */}
          {frost > 0 && (
            <>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]} material={toon("#bfe4ff", { emissive: "#2d5d8c" })}>
                <ringGeometry args={[BASE_R + 0.2, BASE_R + 0.2 + 9 * frost, 48]} />
              </mesh>
              {Array.from({ length: 10 }, (_, k) => {
                const a = (k / 10) * Math.PI * 2, age = ((f + k * 11) % 50) / 50;
                return (
                  <mesh key={k} position={[Math.cos(a) * (BASE_R + 3), 0.5 + age * 4, Math.sin(a) * (BASE_R + 3)]} material={new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 * (1 - age) * frost })}>
                    <sphereGeometry args={[0.8 + age * 1.6, 10, 8]} />
                  </mesh>
                );
              })}
            </>
          )}
          {/* mud buckets from the extraction */}
          {Array.from({ length: buckets }, (_, k) => (
            <group key={k} position={[-BASE_R - 6 - (k % 3) * 1.1, 0, 8 + Math.floor(k / 3) * 1.1]}>
              <mesh position={[0, 0.4, 0]} material={toon("#7d8a99")} castShadow><cylinderGeometry args={[0.45, 0.35, 0.8, 12]} /></mesh>
              <mesh position={[0, 0.82, 0]} material={toon("#5d422b")}><cylinderGeometry args={[0.42, 0.42, 0.06, 12]} /></mesh>
            </group>
          ))}

          {/* ---------------- characters ---------------- */}
          {loc(0) && (
            <>
              <Char kind="engineer" pos={[-10.5, 0, 4]} f={f} pose={{ armR: 0.6 + 0.5 * dig(20), armL: 0.9 + 0.3 * dig(20), tool: "shovel", lean: 0.12 * dig(20) }} />
              <Clods f={f} at={[-10.8, 0.3, 4.2]} every={20} dir={-1} from={4} to={S(1)} />
            </>
          )}
          {loc(1) && [[12, 30], [18, 36], [-6, 40], [26, 46], [8, 52]].map(([x, z], k) => (
            <Char key={k} kind={(["tourist1", "tourist2", "tourist3"] as const)[k % 3]} pos={[x, 0, z]} f={f} seed={k} scale={1.2} pose={{ armR: k % 2 ? 2.6 : 0.2 }} />
          ))}
          {loc(4) && (
            <Char kind="official" pos={[-1.9, 0, 9.8]} f={f} pose={{ armR: f > W(4, "doors") ? 1.4 : 0.3, armL: 0.25, tool: "key", shock: f > W(4, "night") }} />
          )}
          {loc(5) && [[-6, 15, "engineer"], [-3, 14, "official"], [0, 15.5, "worker"], [3, 14.5, "engineer"], [6, 15, "worker"]].map(([x, z, k], n) => (
            <Char key={n} kind={k as any} pos={[x as number, 0, z as number]} f={f} seed={n} flip={n % 2 === 1} pose={{ armR: 2.2 + 0.25 * Math.sin(f / 4 + n), armL: 0.2 }} />
          ))}
          {loc(6) && [[10, 6], [-6, 10], [2, 11]].map(([x, z], n) => (
            <Char key={n} kind="worker" pos={[x, 0, z]} f={f} seed={n} scale={1.4} pose={{ armR: 0.6 + 0.5 * dig(18, n * 6), armL: 0.9, tool: "shovel", lean: 0.1 * dig(18, n * 6) }} />
          ))}
          {loc(7) && <Char kind="worker" pos={[10, 0, 16]} f={f} scale={1.2} pose={{ armR: 1.2, shock: f > W(7, "lurches"), armL: f > W(7, "lurches") ? 2.6 : 0.3 }} />}
          {loc(8) && <Char kind="worker" pos={[-17, 0, 9]} f={f} scale={1.2} pose={{ armR: 2.4, armL: 2.4 }} />}
          {loc(9) && [[8, 13], [-4, 13]].map(([x, z], n) => (
            <Char key={n} kind="worker" pos={[x, 0, z]} f={f} seed={n} scale={1.2} pose={{ armR: 1.0, tool: "drill" }} />
          ))}
          {(loc(11) || loc(12)) && (
            <>
              <Char kind="engineer" pos={[-6.2, 0, 20]} f={f} pose={loc(11) ? { armR: 2.7 + 0.1 * Math.sin(f / 5) } : { armR: 1.0 + 0.2 * Math.sin(f / 6), armL: 0.2 }} />
              <Char kind="official" pos={[-8.4, 0, 18.6]} f={f} seed={2} flip pose={{ shock: loc(12) || f > W(11, "insane"), armL: loc(12) ? 2.6 : 0.2, armR: loc(12) ? 2.6 : 0.2 }} />
              <Char kind="worker" pos={[-4.0, 0, 18.2]} f={f} seed={3} pose={{ shock: loc(12), armR: loc(12) ? 2.4 : 0.2, tool: "shovel" }} />
            </>
          )}
          {loc(13) && (
            <Char kind="engineer" pos={[lerp(10, -13, smooth((f - W(13, "From")) / 26)), 0, 6]} f={f} scale={1.6} pose={{ bob: Math.abs(Math.sin(f / 4)) * 0.08, armR: f > W(13, "high") ? 2.8 : 0.4 }} />
          )}
          {loc(17) && [0, 1].map((n) => (
            <Char key={n} kind="worker" pos={[-BASE_R - 9 + n * 4, 0, 11]} f={f} seed={n} scale={1.2} pose={{ armR: 0.3, tool: "bucket", bob: Math.abs(Math.sin(f / 5 + n)) * 0.06 }} />
          ))}
          {loc(18) && [[4, 14], [1.5, 16], [-2, 15], [5, 17], [-3.5, 17]].map(([x, z], n) => {
            const go = smooth((f - W(18, "open") - n * 6) / 40);
            return <Char key={n} kind={(["tourist1", "tourist2", "tourist3"] as const)[n % 3]} pos={[x * (1 - go), 0, lerp(z, 9.5, go)]} f={f} seed={n} pose={{ bob: Math.abs(Math.sin(f / 4 + n)) * 0.07, armR: 2.6, armL: n % 2 ? 2.6 : 0.2 }} />;
          })}
          {loc(19) && (
            <>
              <Char kind="engineer" pos={[-6.8, 0, 21]} f={f} pose={{ armR: f > W(19, "stop") ? 1.6 : 0.3 }} />
              <Char kind="worker" pos={[-4.6, 0, 20.4]} f={f} seed={4} flip pose={{ armR: 0.9, tool: "drill", shock: f > W(19, "stop") + 6 }} />
            </>
          )}
          {loc(20) && <Char kind="tourist1" pos={[20.4, 0, 72]} f={f} flip pose={{ armR: 2.1, armL: 0.3, lean: 0.1 }} />}
        </>
      )}

      {inSection && (
        <>
          <Section sinkN={sinkN} />
          <group position={[SX, 0, 0]}>
            <Tower tilt={tilt} />
          </group>
          {/* the foundation, cut open on the face */}
          <group position={[SX, -Math.sin((tilt * Math.PI) / 180) * BASE_R, 12.08]} rotation={[0, 0, (-tilt * Math.PI) / 180]}>
            <mesh position={[0, -2.7, 0]} material={toon("#9c9282")}><planeGeometry args={[20, 3.0]} /></mesh>
          </group>
          {/* drills: slanted tubes from the north side going under the foundation */}
          {i >= 14 &&
            [0, 1, 2].map((n) => {
              const len = 14 * (i === 15 ? 1 : easeOut((f - W(14, "drills") - n * 6) / 24));
              const x0 = SX - 19 - n * 1.2, y0 = 0.2;
              const ang = -0.27 - n * 0.05;
              return (
                <group key={n} position={[x0, y0, 12.12]} rotation={[0, 0, ang]}>
                  <mesh position={[len / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={toon("#b23a2e")}>
                    <cylinderGeometry args={[0.28, 0.28, Math.max(0.01, len), 8]} />
                  </mesh>
                  {/* mud plugs moving up the tube */}
                  {f > W(14, "pull") &&
                    [0, 1, 2].map((m) => {
                      const u = ((f - W(14, "pull") + m * 12 + n * 5) % 36) / 36;
                      return (
                        <mesh key={m} position={[len * (1 - u), 0, 0.2]} material={toon("#5d422b")}>
                          <circleGeometry args={[0.42, 10]} />
                        </mesh>
                      );
                    })}
                </group>
              );
            })}
          {i >= 14 && (
            <>
              <Char kind="worker" pos={[SX - 22, 0, 9]} f={f} scale={1.4} pose={{ armR: 0.6 + 0.3 * dig(16), tool: "bucket" }} />
              <Char kind="engineer" pos={[SX - 25, 0, 8]} f={f} seed={2} scale={1.4} pose={{ armR: 0.4 }} />
            </>
          )}
        </>
      )}
    </>
  );
};
