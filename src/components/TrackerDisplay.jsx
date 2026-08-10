import React, { useEffect, useState } from "react";
import DisplayIcon from "./DisplayIcon";
import axios from "axios";
import { usePokemonStore } from "../store/usePokemonStore";
import { Box, styled } from "@mui/material";

const HEX_WIDTH = "30cqw";

const Column = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "2cqh",
  height: "100%",
});

const ColumnOffset = styled(Column)({
  marginLeft: "-8cqh",
  marginRight: "-8cqh",
});

const HexWrapper = styled(Box)({
  width: HEX_WIDTH,
});

const TrackerDisplay = () => {
  const types = usePokemonStore((state) => state.types);

  const [r1, r2, r3] = [
    types.slice(0, 3),
    types.slice(3, 5),
    types.slice(5, 8),
  ];

  return (
    <Box
      component="div"
      className="tracker-display"
      sx={{
        width: "100%",
        height: "100%",
        minWidth: "0",
        minHeight: "0",
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        padding: "3% 4%",
        containerType: "size",
        containerName: "hexGrid",
      }}
    >
      <Column>
        {r1.map((type) => {
          return (
            <HexWrapper key={type.id}>
              <DisplayIcon pokemonType={type} />
            </HexWrapper>
          );
        })}
      </Column>
      <ColumnOffset>
        {r2.map((type) => {
          return (
            <HexWrapper key={type.id}>
              <DisplayIcon pokemonType={type} />
            </HexWrapper>
          );
        })}
      </ColumnOffset>
      <Column>
        {r3.map((type) => {
          return (
            <HexWrapper key={type.id}>
              <DisplayIcon pokemonType={type} />
            </HexWrapper>
          );
        })}
      </Column>
    </Box>
  );
};

export default TrackerDisplay;
