import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import * as THREE from "three";
import { Scene } from "./Scene";
import { S } from "./timeline";

// dips to black only where the place or the time of day changes
const DIPS = [2, 3, 4, 5, 10, 11, 14, 16];
const Fade: React.FC = () => {
  const f = useCurrentFrame();
  let o = 0;
  for (const i of DIPS) { const c = S(i) - 2; const d = Math.abs(f - c); if (d < 7) o = Math.max(o, 1 - d / 7); }
  return <AbsoluteFill style={{ background: "#000", opacity: o }} />;
};

export const Pisa: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 42, near: 0.15, far: 3000 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}>
        <Scene />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(40,20,10,0.38) 100%)" }} />
      <Fade />
      {audio && <Audio src={staticFile("mix.wav")} />}
    </AbsoluteFill>
  );
};
