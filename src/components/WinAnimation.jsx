import React from "react";
import { useSpring, animated } from "react-spring";

const WinAnimation = ({ winAmount }) => {
  const props = useSpring({
    from: { opacity: 0, transform: "translateY(-100px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { duration: 500 },
  });

  return (
    <animated.div
      style={props}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-black bg-opacity-75 p-8 rounded-lg"
    >
      <h2 className="text-4xl font-bold text-yellow-400">BIG WIN!</h2>
      <p className="text-2xl text-red-500 text-center mt-4">+{winAmount}</p>
    </animated.div>
  );
};

export default WinAnimation;
