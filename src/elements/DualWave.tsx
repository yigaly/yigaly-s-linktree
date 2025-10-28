import React from "react";

interface WaveOptions {
  width?: string;
  height?: string;
  viewBox?: string;
  durA?: string;
  durB?: string;
  className?: string;
}

export const createWave = (
  wavePathsA: string[],
  wavePathsB: string[],
  options: WaveOptions = {}
) => {
  const {
    width = "100%",
    height = "30%",
    viewBox = "0 0 1440 320",
    durA = "6s",
    durB = "8s",
    className = "wave",
  } = options;

  const WaveComponent: React.FC = () => (
    <svg
      className={className}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      style={{ width, height, background: "transparent" }}
      preserveAspectRatio="none"
    >
      <path fill="var(--wave1-color)" fillOpacity="0.6">
        <animate
          attributeName="d"
          dur={durA}
          repeatCount="indefinite"
          values={[...wavePathsA, wavePathsA[0]].join(";")}
        />
      </path>
      <path fill="var(--wave2-color)" fillOpacity="0.8">
        <animate
          attributeName="d"
          dur={durB}
          repeatCount="indefinite"
          values={[...wavePathsB, wavePathsB[0]].join(";")}
        />
      </path>
    </svg>
  );

  return WaveComponent;
};

const wavePathsA = [
  "M0,160 C480,200 960,120 1440,160 L1440,0 L0,0 Z",
  "M0,140 C480,180 960,140 1440,160 L1440,0 L0,0 Z",
];

const wavePathsB = [
  "M0,180 C480,140 960,180 1440,140 L1440,0 L0,0 Z",
  "M0,160 C480,100 960,160 1440,140 L1440,0 L0,0 Z",
];

export const DualWave = createWave(wavePathsA, wavePathsB, {
  className: "wave",
});

const wavePathsAInverse = [
  "M1440,160 C960,120 480,200 0,160 L0,320 L1440,320 Z",
  "M1440,140 C960,140 480,180 0,160 L0,320 L1440,320 Z",
];

const wavePathsBInverse = [
  "M1440,180 C960,180 480,140 0,140 L0,320 L1440,320 Z",
  "M1440,160 C960,160 480,100 0,140 L0,320 L1440,320 Z",
];

export const DualWaveInverse = createWave(
  wavePathsAInverse,
  wavePathsBInverse,
  { className: "inversewave" }
);
