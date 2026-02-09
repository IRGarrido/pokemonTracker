import React, { useState } from "react";
import pokedexIcon from "/icons/pokedexIcon.svg";
import pokeballIcon from "/icons/pokeball.svg";
import { Box, Button } from "@mui/material";
import { usePokemonStore } from "../store/usePokemonStore";
import { useUIStore } from "../store/useUIStore";

const PlayerInfo = () => {
  const caughtPokemon = usePokemonStore((state) => state.caught);
  const numberPokeballs = usePokemonStore((state) => state.numberPokeballs);
  const openPokeballs = useUIStore((state) => state.openPokeballs);
  const trainer = useUIStore((state) => state.trainer);

  const numberPokemons = caughtPokemon.length + 1;

  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        borderBottom: "4px solid #F3F0E7",
        display: "flex",
      }}
    >
      <div
        className="pokemon-counter"
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: "2rem",
        }}
      >
        <img
          src={pokedexIcon}
          alt="NºPokemons"
          style={{ height: "8rem", width: "auto" }}
        />
        <h3
          className="Roboto Mono"
          style={{ lineHeight: "100%", fontSize: "4rem" }}
        >
          {numberPokemons.toFixed(0)}
        </h3>
      </div>
      <h1
        className="player-name holtwood-one-sc-regular"
        style={{
          flex: 2,
          lineHeight: "100%",
          fontSize: "4rem",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {trainer.name}
      </h1>
      <div
        className="pokeballs-counter"
        style={{
          flex: 1,
          display: "flex",
          textAlign: "center",
          alignItems: "center",
          justifyContent: "center",
          gap: "2rem",
        }}
      >
        <Button
          onClick={openPokeballs}
          sx={{
            backgroundColor: trainer.primaryColor,
            borderRadius: "1rem",
            height: "10rem",
            width: "10rem",
          }}
        >
          <img src={pokeballIcon} alt="NºPokemons" style={{ height: "8rem" }} />
        </Button>
        <h3
          className="Roboto Mono"
          style={{ lineHeight: "100%", fontSize: "4rem" }}
        >
          x{numberPokeballs.toPrecision(2)}
        </h3>
      </div>
    </Box>
  );
};

export default PlayerInfo;
