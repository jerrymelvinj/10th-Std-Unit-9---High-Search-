import React from "react";
import { Composition } from "remotion";
import { Thembavani } from "./Thembavani";
import { AUDIO_DURATION_SEC, FPS } from "./lyrics";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Thembavani"
      component={Thembavani}
      durationInFrames={Math.ceil(AUDIO_DURATION_SEC * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
