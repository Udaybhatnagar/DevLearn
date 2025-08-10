"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

type FavType = "course" | "resource"
type FavoriteState = {
  favorites: { courses: string[]; resources: string[] }
  isFavorite: (item: { type: FavType; id: string }) => boolean
  toggle: (item: { type: FavType; id: string }) => void
  clear: () => void
}

export const useFavorites = create<FavoriteState>()(
  persist(
    (set, get) => ({
      favorites: { courses: [], resources: [] },
      isFavorite: ({ type, id }) => {
        const arr = type === "course" ? get().favorites.courses : get().favorites.resources
        return arr.includes(id)
      },
      toggle: ({ type, id }) =>
        set((state) => {
          const key = type === "course" ? "courses" : "resources"
          const arr = new Set(state.favorites[key] as string[])
          if (arr.has(id)) arr.delete(id)
          else arr.add(id)
          return { favorites: { ...state.favorites, [key]: Array.from(arr) } }
        }),
      clear: () => set({ favorites: { courses: [], resources: [] } }),
    }),
    {
      name: "devlearn:favorites",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
)
