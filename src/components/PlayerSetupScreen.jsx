import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import { tokens } from "../theme";
import { templates } from "../utils/templates";
import { useNavigate } from "react-router";
import { useUIStore } from "../store/useUIStore";

const MAX_NAME_LENGTH = 12;

export default function PlayerSetupScreen({ onStart, onBack }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [companionId, setCompanionId] = useState(null);
  const setTrainer = useUIStore((state) => state.setTrainer);

  const trimmedName = name.trim();
  const hasName = trimmedName.length > 0;
  const hasCompanion = Boolean(companionId) || companionId == 0;
  const isReady = hasName && hasCompanion;

  const feedback = useMemo(() => {
    if (isReady) {
      const companion = templates.find((_, index) => index === companionId);
      return {
        text: `Tudo pronto! ${trimmedName} + ${companion?.main}`,
        tone: "ready",
      };
    }
    if (!hasName && !hasCompanion) {
      return {
        text: "Digite seu nome e escolha um companheiro",
        tone: "pending",
      };
    }
    if (!hasName) {
      return { text: "Falta digitar seu nome, valente(a)!", tone: "pending" };
    }
    return { text: "Escolha um companheiro para continuar", tone: "pending" };
  }, [isReady, hasName, hasCompanion, trimmedName, companionId]);

  const handleStart = () => {
    if (!isReady) return;
    const trainer = {
      name: name,
      main: templates[companionId].main,
      primaryColor: templates[companionId].primaryColor,
      secundaryColor: templates[companionId].secundaryColor,
      image: templates[companionId].image,
    };
    setTrainer(trainer);
    navigate("/tracker");
  };

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 3, sm: 4 },
        py: { xs: 3, sm: 4 },
        overflowY: "auto",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 560,
          display: "flex",
          flexDirection: "column",
          gap: 3,
          padding: 3,
          borderRadius: 3,
          backgroundColor: tokens.bgPanel,

          "@media (orientation: landscape) and (max-height: 500px)": {
            maxWidth: 780,
            gap: 0,
            flexDirection: "row",
            alignItems: "center",
          },
        }}
      >
        {/* ---- Left column (landscape) / top (portrait): name + feedback + CTA */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
            flex: "0 0 auto",
            "@media (orientation: landscape) and (max-height: 500px)": {
              flex: "0 0 46%",
              pr: 3,
              gap: 1.5,
            },
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: { xs: "1.1rem", sm: "1.3rem" },
              color: tokens.paperWhite,
              textAlign: { xs: "center", sm: "left" },
              "@media (orientation: landscape) and (max-height: 500px)": {
                fontSize: "0.95rem",
                textAlign: "left",
              },
            }}
          >
            Quem é você?
          </Typography>

          <TextField
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, MAX_NAME_LENGTH))}
            placeholder="SEU NOME"
            variant="outlined"
            fullWidth
            inputProps={{
              maxLength: MAX_NAME_LENGTH,
              style: { textTransform: "uppercase", letterSpacing: "2px" },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                fontFamily: "'VT323', monospace",
                fontSize: "1.6rem",
                color: tokens.paperWhite,
                bgcolor: "rgba(0,0,0,0.35)",
                borderRadius: "10px",
                "& fieldset": {
                  borderColor: tokens.bgPanelAlt,
                  borderWidth: 3,
                },
                "&:hover fieldset": { borderColor: tokens.paperWhite },
                "&.Mui-focused fieldset": { borderColor: tokens.paperWhite },
              },
            }}
          />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
              "@media (orientation: landscape) and (max-height: 500px)": {
                mt: 1,
              },
            }}
          >
            <Typography
              role="status"
              aria-live="polite"
              sx={{
                fontFamily: "'VT323', monospace",
                fontSize: "1.2rem",
                color:
                  feedback.tone === "ready"
                    ? tokens.paperWhite
                    : tokens.paperWhite,
                textAlign: { xs: "center", sm: "left" },
                minHeight: "1.6em",
                animation:
                  feedback.tone === "ready"
                    ? "none"
                    : "flicker 2.4s ease-in-out infinite",
              }}
            >
              {feedback.tone === "ready" ? "✔ " : "▸ "}
              {feedback.text}
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                justifyContent: { xs: "center", sm: "flex-start" },
              }}
            >
              <Button
                onClick={onBack}
                variant="text"
                sx={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "0.75rem",
                  color: tokens.paperWhite,
                  "&:hover": {
                    color: tokens.paperWhite,
                    bgcolor: "transparent",
                  },
                }}
              >
                ◀ voltar
              </Button>

              <Button
                onClick={handleStart}
                disabled={!isReady}
                variant="contained"
                sx={{
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "0.85rem",
                  px: 3.5,
                  py: 1.3,
                  borderRadius: "10px",
                  color: tokens.bgVoid,
                  bgcolor: tokens.neonGold,
                  border: "3px solid #7a5c00",
                  boxShadow: "0 5px 0 #b8860b",
                  transition:
                    "transform 0.08s ease, box-shadow 0.08s ease, opacity 0.15s ease",
                  "&:hover": {
                    bgcolor: tokens.neonGold,
                    transform: "translateY(2px)",
                    boxShadow: "0 3px 0 #b8860b",
                  },
                  "&.Mui-disabled": {
                    bgcolor: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.35)",
                    border: "3px solid rgba(255,255,255,0.1)",
                    boxShadow: "none",
                  },
                }}
              >
                Iniciar ▶
              </Button>
            </Box>
          </Box>
        </Box>

        {/* ---- Right column (landscape) / bottom (portrait): companion grid */}
        <Box
          sx={{
            flex: "1 1 auto",
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
            mt: { xs: 1, sm: 0 },
            "@media (orientation: landscape) and (max-height: 500px)": {
              mt: 0,
              gap: 1,
            },
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: { xs: "0.9rem", sm: "1rem" },
              color: tokens.paperWhite,
              textAlign: "center",
              "@media (orientation: landscape) and (max-height: 500px)": {
                fontSize: "0.8rem",
              },
            }}
          >
            Escolha seu companheiro
          </Typography>

          <Box
            role="radiogroup"
            aria-label="Escolha seu companheiro"
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(64px, 1fr))",
              gap: { xs: 1.25, sm: 1.5 },
              "@media (orientation: landscape) and (max-height: 500px)": {
                gridTemplateColumns: "repeat(3, minmax(48px, 1fr))",
                gap: 1,
              },
            }}
          >
            {templates.map((companion, index) => {
              const selected = index === companionId;
              return (
                <ButtonBase
                  key={index}
                  role="radio"
                  aria-checked={selected}
                  aria-label={companion.main}
                  onClick={() => setCompanionId(index)}
                  sx={{
                    position: "relative",
                    aspectRatio: "1 / 1",
                    borderRadius: "14px",
                    bgcolor: selected
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(0,0,0,0.3)",
                    border: `3px solid ${selected ? companion.primaryColor : tokens.bgPanelAlt}`,
                    boxShadow: selected
                      ? `0 0 0 3px rgba(0,0,0,0.4), 0 0 16px ${companion.primaryColor}`
                      : "none",
                    transform: selected ? "scale(1.06)" : "scale(1)",
                    transition:
                      "transform 0.12s ease, box-shadow 0.15s ease, border-color 0.15s ease",
                    p: 1,
                    "&:hover": { borderColor: companion.secundaryColor },
                  }}
                >
                  <Box
                    component="img"
                    src={companion.image}
                    sx={{
                      aspectRatio: "1/1",
                      overflow: "hidden",
                      backgroundSize: "center",
                    }}
                  />

                  {selected && (
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        top: -8,
                        right: -8,
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        bgcolor: tokens.paperWhite,
                        color: tokens.bgVoid,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.85rem",
                        fontWeight: "bold",
                        border: `2px solid ${tokens.bgVoid}`,
                      }}
                    >
                      ✓
                    </Box>
                  )}
                </ButtonBase>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
