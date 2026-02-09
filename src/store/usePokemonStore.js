import { create } from "zustand";
import axios from "axios";

export const usePokemonStore = create((set, get) => ({
  numberPokeballs: 20,
  caught: [],
  pokemons: [],
  types: [],
  isLoading: false,
  error: null,

  fetchInitialData: async () => {
    set({ isLoading: true });
    try {
      const [pokemonsRes, typesRes] = await Promise.all([
        axios.get("/api/pokemons.json"),
        axios.get("/api/types.json"),
      ]);

      set({
        pokemons: pokemonsRes.data,
        types: typesRes.data,
        isLoading: false,
      });
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      set({ error: "Falha ao carregar dados", isLoading: false });
    }
  },

  pokemonCatch: (pokemon) =>
    set((state) =>
      state.caught.some((p) => p.id === pokemon.id)
        ? state
        : { caught: [...state.caught, pokemon] },
    ),

  pokemonRelease: (pokemon) =>
    set((state) => ({
      caught: state.caught.filter((p) => p.id !== pokemon.id),
    })),

  getCaughtByType: (type) => get().caught.filter((p) => p.typeId === type),

  setNumberPokeballs: (value) => set({ numberPokeballs: value }),
}));
