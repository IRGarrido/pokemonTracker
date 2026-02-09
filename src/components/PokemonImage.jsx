import React from "react";
import { useUIStore } from "../store/useUIStore";

const PokemonImage = ({ imageUrl, pokemonName }) => {
  const trainer = useUIStore((state) => state.trainer);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "50%",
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
        <img
          src={trainer.image}
          alt={trainer.main}
          style={{
            flexGrow: 1,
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
            fontSize: "4rem",
            lineHeight: "150%",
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
      <h3
        style={{
          backgroundColor: trainer.secundaryColor,
          height: "6rem",
          textAlign: "center",
          lineHeight: "300%",
          fontSize: "2rem",
          fontFamily: "Roboto Mono, monospace",
          textTransform: "uppercase",
          color: "#FFFFFF",
        }}
      >
        +1 in battle
      </h3>
    </div>
  );
};

export default PokemonImage;
