"use client";

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { ColorModeProvider } from "./color-mode";

export function Provider(props: { children: React.ReactNode }) {
  return (
    <ColorModeProvider defaultTheme="light">
      <ChakraProvider value={defaultSystem}>{props.children}</ChakraProvider>
    </ColorModeProvider>
  );
}
