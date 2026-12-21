import { CssBaseline, ThemeProvider } from "@mui/material";

import App from "@/App";
import { portfolioTheme } from "@/theme/theme";

export const ThemedApp = () => {
  return (
    <ThemeProvider theme={portfolioTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
};
