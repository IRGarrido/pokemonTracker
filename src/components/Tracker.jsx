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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <PlayerInfo />
        <main
          className="tracker"
          style={{
            flex: 1,
            minheight: "0",
            display: "flex",
            flexDirection: "row",
            overflow: "hidden",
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
