"use client"

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import { ThemeProvider } from "next-themes"

// Create a custom configuration for Chakra UI with custom fonts and theme tokens
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: "var(--font-fraunces), Georgia, serif" },
        body: {
          value: "var(--font-instrument-sans), ui-sans-serif, system-ui, sans-serif",
        },
      },
    },
  },
})

const system = createSystem(defaultConfig, config)

export function Provider(props: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {props.children}
      </ThemeProvider>
    </ChakraProvider>
  )
}
