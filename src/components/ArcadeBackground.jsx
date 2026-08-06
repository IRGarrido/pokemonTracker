import { useMemo } from "react";
import Box from "@mui/material/Box";
import { tokens } from "../theme";
import BackgroundImage from "../assets/homeBackground.png";

export default function ArcadeBackground({ children }) {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100dvh",
        width: "100%",
        overflow: "hidden",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundImage: `url(${BackgroundImage})`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* starfield */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          width: "2px",
          height: "2px",
          borderRadius: "50%",
          animation: "starTwinkle 4.5s ease-in-out infinite",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          width: "2px",
          height: "2px",
          borderRadius: "50%",
          animation: "starTwinkle 3s ease-in-out infinite reverse",
        }}
      />

      {/* scanlines */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 4px)",
          animation:
            "scanlineDrift 0.6s linear infinite, flicker 5s ease-in-out infinite",
          mixBlendMode: "overlay",
        }}
      />

      {/* vignette */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          boxShadow: "inset 0 0 12vmin rgba(0,0,0,0.75)",
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100dvh",
          px: "env(safe-area-inset-right) env(safe-area-inset-left)",
          pt: "env(safe-area-inset-top)",
          pb: "env(safe-area-inset-bottom)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
