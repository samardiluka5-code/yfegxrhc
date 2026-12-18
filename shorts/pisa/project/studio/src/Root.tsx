import React from "react";
import { Composition } from "remotion";
import { Pisa } from "./Pisa";
import { TOTAL, FPS } from "./timeline";
export const Root: React.FC = () => (
  <Composition id="PisaShort" component={Pisa} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true }} />
);
