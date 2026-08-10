import React from "react";
import { useUIStore } from "../store/useUIStore";
import { Box } from "@mui/material";

const PokemonImage = ({ imageUrl, pokemonName }) => {
  const trainer = useUIStore((state) => state.trainer);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "30%",
        borderRight: "4px solid #F3F0E7",
        flexShrink: 1,
      }}
    >
      <figure
        style={{
          height: "100%",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          component="img"
          src={trainer.image}
          alt={trainer.main}
          sx={{
            flexGrow: 1,
            height: "100%",
            width: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <figcaption
          style={{
            backgroundColor: trainer.primaryColor,
            height: "6rem",
            textAlign: "center",
            fontFamily: "Holtwood One SC, serif",
            fontSize: "1rem",
            textShadow: `
            4px 4px 0 #2A2529,
            -4px -4px  0 #2A2529,
            -4px 4px  0 #2A2529,
            4px -4px 0 #2A2529
            `,
          }}
        >
          {trainer.main}
        </figcaption>
      </figure>
    </div>
  );
};

export default PokemonImage;
