import { create } from "zustand";
import Pokeball from "/images/pokeball.jpg";

export const useUIStore = create((set) => ({
  renderList: false,
  renderPokeballs: false,
  currentType: null,
  trainer: {
    name: "Trainer",
    main: "Pokemon",
    primaryColor: "#AB1F22",
    secundaryColor: "#4A4A4A",
    image: Pokeball,
  },

  openList: () => set({ renderList: true }),
  closeList: () => set({ renderList: false }),
  openPokeballs: () => set({ renderPokeballs: true }),
  closePokeballs: () => set({ renderPokeballs: false }),
  setSelectedType: (typeId) => set({ currentType: typeId }),
  setTrainer: (trainer) => set({ trainer: trainer }),
}));
