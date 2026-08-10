import React, { useState } from "react";
import pokedexIcon from "/icons/pokedexIcon.svg";
import pokeballIcon from "/icons/pokeball.svg";
import { Box, Button, Typography } from "@mui/material";
import { usePokemonStore } from "../store/usePokemonStore";
import { useUIStore } from "../store/useUIStore";

const format = (n) => String(Math.trunc(n)).padStart(2, "0");

const HeaderArea = ({ onClick, icon, name, color, counter }) => (
  <>
    <Button
      onClick={onClick}
      sx={{
        backgroundColor: color,
        borderRadius: "1rem",
        minWidth: "0",
        height: "80%",
        aspectRatio: "1/1",
      }}
    >
      <img src={icon} alt={name} style={{ height: "100%" }} />
    </Button>
    <Typography variant="h4" fontWeight={600}>
      x{format(counter)}
    </Typography>
  </>
);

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
        flex: "0 0 10%",
        minHeight: 0,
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
        <HeaderArea
          icon={pokedexIcon}
          name={"Pokemons"}
          color={trainer.primaryColor}
          counter={numberPokemons}
        />
      </div>
      <Typography
        variant="h4"
        noWrap
        className="player-name holtwood-one-sc-regular"
        sx={{
          flex: 1,
          px: 1,

          display: "flex",
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {trainer.name}
      </Typography>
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
        <HeaderArea
          onClick={openPokeballs}
          icon={pokeballIcon}
          name={"Pokebolas"}
          color={trainer.primaryColor}
          counter={numberPokeballs}
        />
      </div>
    </Box>
  );
};

export default PlayerInfo;
