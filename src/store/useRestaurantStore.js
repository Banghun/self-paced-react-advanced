import { create } from 'zustand';
import { ALL_CATEGORY } from '../constants/categories';

export const useRestaurantStore = create((set) => ({
  selectedCategory: ALL_CATEGORY,
  selectedRestaurantId: null,
  isAddModalOpen: false,

  setSelectedCategory: (category) => set({ selectedCategory: category }),
  selectRestaurant: (id) => set({ selectedRestaurantId: id }),
  clearSelectedRestaurant: () => set({ selectedRestaurantId: null }),
  openAddModal: () => set({ isAddModalOpen: true }),
  closeAddModal: () => set({ isAddModalOpen: false }),
}));
