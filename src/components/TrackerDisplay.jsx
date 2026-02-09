import React, { useEffect, useState } from "react";
import DisplayIcon from "./DisplayIcon";
import axios from "axios";
import { usePokemonStore } from "../store/usePokemonStore";

const TrackerDisplay = () => {
  const types = usePokemonStore((state) => state.types);

  return (
    <div
      className="tracker-display"
      style={{
        padding: "5rem",
        width: "100%",
        gap: "2rem",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {types.map((type) => {
        return (
          <DisplayIcon
            key={type.id}
            pokemonType={type}
          />
        );
      })}
    </div>
  );
};

export default TrackerDisplay;
