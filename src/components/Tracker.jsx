import TrackerDisplay from "./TrackerDisplay";
import PokemonImage from "./PokemonImage";
import PlayerInfo from "./PlayerInfo";
import { Box } from "@mui/material";
import PokemonList from "./PokemonList";
import { useUIStore } from "../store/useUIStore";
import PokeballsHandler from "./PokeballsHandler";

const Tracker = () => {
  const renderList = useUIStore((state) => state.renderList);
  const renderPokeballs = useUIStore((state) => state.renderPokeballs);
  const currentType = useUIStore((state) => state.currentType);

  return (
    <>
      {renderPokeballs && <PokeballsHandler />}
      {renderList && <PokemonList selectedType={currentType} />}
      <Box
        className="tracker-container"
        sx={{
          display: "grid",
          gridTemplateRows: "12rem auto",
          minHeight: "100vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <PlayerInfo />
        <main
          className="tracker"
          style={{
            display: "flex",
            width: "100%",
          }}
        >
          <PokemonImage />
          <TrackerDisplay />
        </main>
      </Box>
    </>
  );
};

export default Tracker;
