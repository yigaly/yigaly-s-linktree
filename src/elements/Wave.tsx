import React from "react";
import { useSpring, animated } from "react-spring";

const Wave = () => {
  const props = useSpring({
    loop: { reverse: true },
    from: { waveOffset: 0 },
    to: { waveOffset: 20 },
    config: { duration: 4000 },
  });

  return (
    <svg viewBox="0 0 1440 320" style={{ width: "100%", height: "200px" }}>
      <animated.path
        fill="#0099ff"
        fillOpacity="0.6"
        d={props.waveOffset.to(
          (x) => `
          M0,160 
          C480,${160 + x} 960,${160 - x} 1440,160 
          L1440,320 
          L0,320 
          Z
        `
        )}
      />
    </svg>
  );
};

export default Wave;
