import React from "react";
import "../css/containers.css";
import "../App.css";
import { DualWave, DualWaveInverse } from "./DualWave";

const Background: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  return (
    <div className="bg">
      <DualWave />
      <DualWaveInverse />
      <div className="bgcolor"></div>
      <div className="bg-style">{children}</div>
    </div>
  );
};

export default Background;
