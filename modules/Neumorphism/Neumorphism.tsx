import {
  Canvas,
  Fill,
  Box,
  BoxShadow,
  rrect,
  rect,
} from "@shopify/react-native-skia";
import React from "react";

const PADDING = 32;
const SIZE = 256 - 64;
const R = 32;

export const Neumorphism = () => {
  return (
    <Canvas style={{ flex: 1 }}>
      <Fill color="lightblue" />
      {/* Outer shadows - neumorphic raised effect */}
      <Box
        box={rrect(rect(PADDING, PADDING, SIZE, SIZE), R, R)}
        color="lightblue"
      >
        <BoxShadow dx={12} dy={12} blur={25} color="#93b8c4" />
        <BoxShadow dx={-12} dy={-12} blur={25} color="#c7f8ff" />
      </Box>

      {/* Inner shadows - neumorphic pressed effect */}
      <Box
        box={rrect(rect(PADDING, 2 * PADDING + SIZE, SIZE, SIZE), R, R)}
        color="lightblue"
      >
        <BoxShadow dx={12} dy={12} blur={25} color="#93b8c4" inner />
        <BoxShadow dx={-12} dy={-12} blur={25} color="#c7f8ff" inner />
      </Box>
    </Canvas>
  );
};
