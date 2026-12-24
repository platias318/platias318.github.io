import "@fontsource-variable/ibm-plex-sans";
import "@fontsource-variable/jetbrains-mono";
import "@/i18n";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemedApp } from "@/components/ThemedApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemedApp />
  </StrictMode>,
);
