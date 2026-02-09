import React, { useEffect, useMemo, useState } from "react";
import DisplayIcon from "./DisplayIcon";
import axios from "axios";
import { usePokemonStore } from "../store/usePokemonStore";
import { useUIStore } from "../store/useUIStore";
import ListComponent from "./ListComponent";
import { Box, Button } from "@mui/material";

const pokemonURL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

const PokemonList = ({ selectedType }) => {
  const closeList = useUIStore((state) => state.closeList);
  const pokemons = usePokemonStore((state) => state.pokemons);
  const types = usePokemonStore((state) => state.types);

  if (selectedType >= types.length + 1 || selectedType < 1) {
    selectedType = null;
  }

  const typesMapping = useMemo(() => {
    return types.reduce((acc, type) => {
      acc[type.id] = type;
      return acc;
    }, {});
  }, [types]);

  const filteredPokemons = useMemo(() => {
    if (!selectedType) return pokemons;
    return pokemons.filter((p) => p.typeId === selectedType);
  }, [pokemons, selectedType]);

  return (
    <>
      <Box
        sx={{
          width: "50vw",
          height: "70vh",
          backgroundColor: "#2A2529",
          position: "absolute",
          top: "15%",
          left: "25%",
          zIndex: 1,
          borderRadius: "24px",
          border: "4px solid #f5f5f5",
          paddingY: "5rem",
          paddingX: "2.5rem",
        }}
      >
        <Button
          variant="contained"
          height="4rem"
          sx={{ backgroundColor: "red" }}
          onClick={closeList}
        >
          X
        </Button>
        <Box
          sx={{
            height: "100%",
            overflowY: "scroll",
          }}
        >
          {filteredPokemons.map((pokemon) => (
            <ListComponent
              key={pokemon.id}
              pokemon={pokemon}
              type={typesMapping[pokemon.typeId]}
              iconSrc={`${pokemonURL}${pokemon.id}.png`}
              closeList={close}
            />
          ))}
        </Box>
      </Box>
    </>
  );
};

export default PokemonList;
