import Tracker from "./components/Tracker";
import PokemonList from "./components/PokemonList";
import "./app.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { useEffect } from "react";
import { usePokemonStore } from "./store/usePokemonStore";
import Gengar from "/images/gengar.jpg";
import Home from "./pages/Home/Home";

function App() {
  useEffect(() => {
    const fetchData = async () => {
      await usePokemonStore.getState().fetchInitialData();
    };
    fetchData();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<Home />} />
          <Route path="/" element={<Home />} />
          <Route path="/tracker" element={<Tracker />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
