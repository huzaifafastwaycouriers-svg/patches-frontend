"use client";

import { create } from "zustand";
import { api } from "@/src/lib/api";

export const useNavbarStore = create((set, get) => ({
  navbarData: null,
  isLoading: false,

  fetchNavbarData: async () => {
    const { navbarData, isLoading } = get();

    if (navbarData !== null || isLoading) {
      return;
    }

    set({ isLoading: true });

    try {
      const response = await api.get(`/api/v1/categories-with-subcategories`);

      set({
        navbarData: response?.data?.data || [],
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
}));
