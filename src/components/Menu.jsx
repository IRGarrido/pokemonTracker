import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  FormControl,
} from "@mui/material";
import Gengar from "/images/gengar.jpg";
import Eevee from "/images/eevee.jpg";
import Gastrodon from "/images/gastrodon.jpg";
import Charizard from "/images/charizard.jpg";
import Venusaur from "/images/venusaur.jpg";
import Blastoise from "/images/blastoise.jpg";

import { replace, useNavigate } from "react-router-dom";
import { useUIStore } from "../store/useUIStore";

const gengarPack = {
  main: "Gengar",
  primaryColor: "#913495",
  secundaryColor: "#392860",
  image: Gengar,
};

const gastrodonPack = {
  main: "Gastrodon",
  primaryColor: "#E36AB3",
  secundaryColor: "#804E2B",
  image: Gastrodon,
};

const eeveePack = {
  main: "Eevee",
  primaryColor: "#9C767C",
  secundaryColor: "#8C5A49",
  image: Eevee,
};
const charizardPack = {
  main: "Charizard",
  primaryColor: "#CE6928",
  secundaryColor: "#D93302",
  image: Charizard,
};
const venusaurPack = {
  main: "Venusaur",
  primaryColor: "#33A7A7",
  secundaryColor: "#016F7C",
  image: Venusaur,
};
const blastoisePack = {
  main: "Blastoise",
  primaryColor: "#0D5993",
  secundaryColor: "#8C5A49",
  image: Blastoise,
};

const templates = [
  gengarPack,
  gastrodonPack,
  eeveePack,
  charizardPack,
  venusaurPack,
  blastoisePack,
];

const Menu = () => {
  const navigate = useNavigate();
  const setTrainer = useUIStore((state) => state.setTrainer);
  const [name, setName] = useState("");
  const [selectedPack, setSelectedPack] = useState(null);

  const handleSubmit = (e, name, selectedPack) => {
    e.preventDefault();
    const trainer = {
      name: name,
      main: templates[selectedPack].main,
      primaryColor: templates[selectedPack].primaryColor,
      secundaryColor: templates[selectedPack].secundaryColor,
      image: templates[selectedPack].image,
    };
    setTrainer(trainer);
    navigate("/tracker", replace);
  };

  return (
    <Paper sx={{ padding: "10rem", margin: "5rem auto", width: "90%" }}>
      <FormControl fullWidth>
        <Box
          display="flex"
          flexDirection="column"
          component="form"
          width="60%"
          margin="0 auto"
          gap="2rem"
          noValidate
          onSubmit={(e) => handleSubmit(e, name, selectedPack)}
        >
          <Typography
            component="h1"
            fontSize="2rem"
            color="#000"
            textAlign="center"
          >
            Pokemon Tracker
          </Typography>
          <Box display="flex" flexWrap="wrap" gap="1rem">
            {templates.map((t, i) => (
              <Button
                key={i}
                onClick={() => setSelectedPack(i)}
                sx={{ border: i === selectedPack ? "4px solid cyan" : "none" }}
              >
                <img
                  src={t.image}
                  height="150px"
                  width="150px"
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              </Button>
            ))}
          </Box>
          <TextField
            id="name"
            name="name"
            label="Nome do Treinador"
            value={name}
            onChange={(e) => setName(e.target.value)}
          ></TextField>
          <Button type="submit" variant="contained">
            Iniciar
          </Button>
        </Box>
      </FormControl>
    </Paper>
  );
};

export default Menu;
