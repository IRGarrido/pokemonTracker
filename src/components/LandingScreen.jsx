import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import MonopolyLogo from "../assets/monopolyLogo.png";
import PokemonLogo from "../assets/pokemonLogo.png";
import { tokens } from "../theme";

export default function LandingScreen({ onPlay }) {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        objectFit: "fill",
        gap: { xs: 5, sm: 6 },
        px: 3,
        py: 4,
        textAlign: "center",
        "@media (orientation: landscape) and (max-height: 500px)": {
          gap: 2.5,
          py: 2,
        },
      }}
    >
      {/* ---- Logo -------------------------------------------------- */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
          animation: "floatBob 3.6s ease-in-out infinite",
        }}
      >
        <Box
          component="img"
          sx={{
            height: 233,
            width: 350,
            maxHeight: { xs: 233, md: 167 },
            maxWidth: { xs: 350, md: 250 },
            borderRadius: 2,
          }}
          alt="Logotipo Pokemon"
          src={PokemonLogo}
        />

        <Box
          sx={{
            width: { xs: 140, sm: 180 },
            height: 4,
            background: `linear-gradient(90deg, transparent, ${tokens.neonGold}, transparent)`,
          }}
        />
        <Box
          component="img"
          sx={{
            height: 233,
            width: 350,
            maxHeight: { xs: 233, md: 167 },
            maxWidth: { xs: 350, md: 250 },
            borderRadius: 2,
          }}
          alt="LogotipoMonopoly"
          src={MonopolyLogo}
        />
      </Box>

      {/* ---- CTA ----------------------------------------------------- */}
      <Button
        onClick={onPlay}
        variant="contained"
        size="large"
        sx={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: { xs: "1rem", sm: "1.15rem" },
          color: tokens.bgVoid,
          bgcolor: tokens.neonGold,
          px: { xs: 4, sm: 5 },
          py: { xs: 1.6, sm: 1.9 },
          borderRadius: "10px",
          border: `3px solid #7a5c00`,
          boxShadow: `0 6px 0 #b8860b, 0 6px 18px rgba(255, 224, 102, 0.45)`,
          transition: "transform 0.08s ease, box-shadow 0.08s ease",
          "&:hover": {
            bgcolor: tokens.neonGold,
            transform: "translateY(2px)",
            boxShadow: `0 4px 0 #b8860b, 0 4px 14px rgba(255, 224, 102, 0.5)`,
          },
          "&:active": {
            transform: "translateY(6px)",
            boxShadow: `0 0px 0 #b8860b, 0 2px 10px rgba(255, 224, 102, 0.4)`,
          },
        }}
      >
        ▶ Jogar
      </Button>
    </Box>
  );
}
