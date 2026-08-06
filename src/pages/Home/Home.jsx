import { useState } from "react";
import Fade from "@mui/material/Fade";
import ArcadeBackground from "../../components/ArcadeBackground";
import LandingScreen from "../../components/LandingScreen";
import PlayerSetupScreen from "../../components/PlayerSetupScreen";

export default function App() {
  const [screen, setScreen] = useState("landing"); // 'landing' | 'setup'

  const handleStartGame = ({ name, companionId }) => {
  };

  return (
    <ArcadeBackground>
      <Fade in={screen === "landing"} unmountOnExit timeout={350}>
        <div style={{ display: "flex", flex: 1 }}>
          <LandingScreen onPlay={() => setScreen("setup")} />
        </div>
      </Fade>

      <Fade in={screen === "setup"} unmountOnExit timeout={350}>
        <div style={{ display: "flex", flex: 1 }}>
          <PlayerSetupScreen
            onStart={handleStartGame}
            onBack={() => setScreen("landing")}
          />
        </div>
      </Fade>
    </ArcadeBackground>
  );
}
