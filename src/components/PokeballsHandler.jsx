import React, { useEffect, useMemo, useState } from "react";
import { usePokemonStore } from "../store/usePokemonStore";
import pokeballIcon from "/icons/pokeball.svg";
import { Box, Button } from "@mui/material";
import { useUIStore } from "../store/useUIStore";

const PokeballsHandler = () => {
  const numberPokeballs = usePokemonStore((state) => state.numberPokeballs);
  const setNumberPokeballs = usePokemonStore(
    (state) => state.setNumberPokeballs,
  );
  const closePokeballs = useUIStore((state) => state.closePokeballs);
  const [value, setValue] = useState(numberPokeballs);
  const trainer = useUIStore((state) => state.trainer);

  const decreasePokeballs = (e) => {
    e.preventDefault();
    if (value <= 0) return;
    setValue((prev) => prev - 1);
  };

  const increasePokeballs = (e) => {
    e.preventDefault();
    setValue((prev) => prev + 1);
  };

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
          zIndex: 2,
          borderRadius: "24px",
          border: "4px solid #f5f5f5",
          paddingY: "5rem",
          paddingX: "2.5rem",
          display: "flex",
          gap: "4rem",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <Box
          display="flex"
          sx={{
            width: "100%",
            height: "8rem",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          <Button
            onClick={(e) => decreasePokeballs(e)}
            sx={{
              backgroundColor: trainer.primaryColor,
              borderRadius: "1rem",
              height: "8rem",
              width: "8rem",
              color: "#f5f5f5",
              fontSize: "10rem",
            }}
          >
            -
          </Button>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "1rem",
            }}
          >
            <img
              src={pokeballIcon}
              alt="NºPokemons"
              style={{ height: "10rem" }}
            />
            <h1 style={{ textAlign: "center", fontSize: "5rem" }}>{value}</h1>
          </div>
          <Button
            onClick={(e) => increasePokeballs(e)}
            sx={{
              backgroundColor: trainer.primaryColor,
              borderRadius: "1rem",
              height: "8rem",
              width: "8rem",
              color: "#f5f5f5",
              fontSize: "10rem",
            }}
          >
            +
          </Button>
        </Box>
        <Box
          display="flex"
          sx={{
            width: "100%",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        >
          <Button
            onClick={closePokeballs}
            sx={{
              border: `4px solid ${trainer.primaryColor}`,
              borderRadius: "1rem",
              height: "6.5rem",
              minWidth: "6.5rem",
              color: "#f5f5f5",
              fontSize: "3rem",
            }}
            variant="outlined"
          >
            Voltar
          </Button>
          <Button
            onClick={(e) => {
              e.preventDefault();
              setNumberPokeballs(value);
              closePokeballs();
            }}
            sx={{
              backgroundColor: trainer.primaryColor,
              borderRadius: "1rem",
              height: "6.5rem",
              minWidth: "6.5rem",
              color: "#f5f5f5",
              fontSize: "3rem",
            }}
          >
            Salvar
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default PokeballsHandler;
