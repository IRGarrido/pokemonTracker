import { createTheme } from "@mui/material/styles";

export const tokens = {
  bgVoid: "#12082b",
  bgPanel: "#1f0f3d",
  bgPanelAlt: "#2a1652",
  neonGold: "#ffe066",
  paperWhite: "#f4f1ea",
  danger: "#ff5252",
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: tokens.paperWhite },
    warning: { main: tokens.neonGold },
    background: {
      default: tokens.bgVoid,
      paper: tokens.bgPanel,
    },
    text: {
      primary: tokens.paperWhite,
      secondary: "#c9c2e0",
    },
  },
  typography: {
    fontFamily: "'VT323', monospace",
    h1: { fontFamily: "'Press Start 2P', monospace" },
    h2: { fontFamily: "'Press Start 2P', monospace" },
    h3: { fontFamily: "'Press Start 2P', monospace" },
    h4: { fontFamily: "'Press Start 2P', monospace" },
    h5: { fontFamily: "'Press Start 2P', monospace" },
    h6: { fontFamily: "'Press Start 2P', monospace" },
    button: {
      fontFamily: "'Press Start 2P', monospace",
      textTransform: "none",
      letterSpacing: "0.5px",
    },
    body1: { fontSize: "1.3rem", lineHeight: 1.4 },
    body2: { fontSize: "1.1rem", lineHeight: 1.4 },
  },
  shape: {
    borderRadius: 14,
  },
});

export default theme;
