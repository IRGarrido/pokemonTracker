import React, { useMemo } from "react";
import { Button } from "@mui/material";
import { usePokemonStore } from "../store/usePokemonStore";
import { useUIStore } from "../store/useUIStore";
import pokeballIcon from "/images/pokeball.svg";
import releaseIcon from "/images/releaseIcon.svg";

const ListComponent = ({ pokemon, iconSrc, type }) => {
  const closeList = useUIStore((state) => state.closeList);
  const pokemonCatch = usePokemonStore((state) => state.pokemonCatch);
  const pokemonRelease = usePokemonStore((state) => state.pokemonRelease);
  const caught = usePokemonStore((state) => state.caught);

  const handleCatch = (pokemon) => {
    pokemonCatch(pokemon);
    closeList();
  };

  const handleRelease = (pokemon) => {
    console.log("realesed:", pokemon);
    console.log("before:", caught);
    pokemonRelease(pokemon);
    closeList();
  };

  const checkCaught = (pokemon) => {
    return caught.some((p) => p.id == pokemon.id);
  };

  return (
    <div
      style={{
        backgroundColor: type.baseColor || "#fff",
        padding: "1rem",
        margin: "1rem",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
      }}
    >
      <img src={iconSrc} style={{ height: "15rem", width: "auto" }} />
      <div>
        <h4>#{pokemon.id}</h4>
        <h1>{pokemon.name}</h1>
      </div>
      {checkCaught(pokemon) ? (
        <Button
          onClick={() => handleRelease(pokemon)}
          sx={{
            backgroundColor: type.darkColor,
            borderRadius: "1rem",
            height: "6.5rem",
            width: "6.5rem",
          }}
        >
          <img src={releaseIcon} alt="NºPokemons" style={{ height: "4rem" }} />
        </Button>
      ) : (
        <Button
          onClick={() => handleCatch(pokemon)}
          sx={{
            backgroundColor: type.darkColor,
            borderRadius: "1rem",
            height: "6.5rem",
            width: "6.5rem",
          }}
        >
          <img src={pokeballIcon} alt="NºPokemons" style={{ height: "4rem" }} />
        </Button>
      )}
    </div>
  );
};

export default ListComponent;
