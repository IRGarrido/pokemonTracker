import { useEffect, useRef, useState } from "react";
import { useUIStore } from "../store/useUIStore";
import { usePokemonStore } from "../store/usePokemonStore";
import { useGesture } from "@use-gesture/react";
import { Box, Button } from "@mui/material";

const LONG_PRESS_TIME = 500;

const SelectionDisplay = ({ selection, current }) => (
  <Box display={"flex"}>
    {selection.map((p, index) => (
      <div
        key={index}
        style={{
          borderRadius: "50%",
          height: "1rem",
          width: "1rem",
          border: "4px solid #f5f5f5",
          backgroundColor: index == current ? "#f5f5f5" : "transparent",
          transition: " 0.2s",
          marginBottom: "0.5rem",
        }}
      ></div>
    ))}
  </Box>
);

const pokemonURL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

const DisplayIcon = ({ pokemonType }) => {
  const openList = useUIStore((state) => state.openList);
  const setSelectedType = useUIStore((state) => state.setSelectedType);
  const caught = usePokemonStore((state) => state.caught);
  const getCaughtByType = usePokemonStore((state) => state.getCaughtByType);
  const [caughtPokemon, setCaughtPokemon] = useState(
    Array(getCaughtByType(pokemonType.id)),
  );
  const [currentPokemon, setCurrentPokemon] = useState(0);
  const longPressTimeout = useRef(null);

  const handleLongPress = (pokemonType) => {
    setSelectedType(pokemonType.id);
    openList();
  };

  const handleClick = () => {
    console.log(caught);
    if (currentPokemon + 1 >= caughtPokemon.length) {
      setCurrentPokemon(0);
    } else {
      setCurrentPokemon((prev) => prev + 1);
    }
  };

  const bind = useGesture({
    onPointerDown: () => {
      longPressTimeout.current = setTimeout(() => {
        handleLongPress(pokemonType);
      }, LONG_PRESS_TIME);
    },

    onPointerUp: () => {
      clearTimeout(longPressTimeout.current);

      handleClick();
    },
  });

  useEffect(() => {
    setCaughtPokemon(getCaughtByType(pokemonType.id));
  }, [caught]);

  useEffect(() => {
    setCurrentPokemon(0);
  }, [caught]);

  return caughtPokemon.length === 0 ? (
    <Button
      {...bind()}
      style={{
        clipPath: "polygon(0% 50%,25% 0%,75% 0%,100% 50%,75% 100%,25% 100%)",
        width: "100%",
        aspectRatio: "1.15 / 1",
        border: "none",
        backgroundColor: pokemonType.baseColor,
        cursor: "pointer",
        transition: "transform 0.2s",
      }}
    >
      <img
        src={`/icons/${pokemonType.icon}`}
        alt={pokemonType.name}
        style={{
          width: "50%",
          height: "50%",
          objectFit: "contain",
        }}
      />
    </Button>
  ) : (
    <Button
      {...bind()}
      style={{
        clipPath: "polygon(0% 50%,25% 0%,75% 0%,100% 50%,75% 100%,25% 100%)",
        width: "100%",
        aspectRatio: "1.15 / 1",
        border: "none",
        backgroundColor: pokemonType.baseColor,
        cursor: "pointer",
        transition: "transform 0.2s",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={`${pokemonURL}${caughtPokemon[currentPokemon].id}.png`}
        alt={pokemonType.name}
        style={{ width: "80%", height: "auto", objectFit: "contain" }}
      />
      <SelectionDisplay selection={caughtPokemon} current={currentPokemon} />
    </Button>
  );
};

export default DisplayIcon;
