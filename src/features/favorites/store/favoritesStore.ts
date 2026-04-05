import {create} from 'zustand';
import type {Station} from '@apptypes/station';
import {StorageService} from '@shared/services/storageService';

const FAVORITES_KEY = 'favorite_stations';

interface FavoritesState {
  favorites: Station[];
  loadFavorites: () => void;
  addFavorite: (station: Station) => void;
  removeFavorite: (stationId: string) => void;
  toggleFavorite: (station: Station) => void;
  isFavorite: (stationId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],

  loadFavorites: () => {
    const stored = StorageService.getObject<Station[]>(FAVORITES_KEY) ?? [];
    set({favorites: stored});
  },

  addFavorite: (station: Station) => {
    const updated = [...get().favorites, station];
    StorageService.setObject(FAVORITES_KEY, updated);
    set({favorites: updated});
  },

  removeFavorite: (stationId: string) => {
    const updated = get().favorites.filter(s => s.id !== stationId);
    StorageService.setObject(FAVORITES_KEY, updated);
    set({favorites: updated});
  },

  toggleFavorite: (station: Station) => {
    if (get().isFavorite(station.id)) {
      get().removeFavorite(station.id);
    } else {
      get().addFavorite(station);
    }
  },

  isFavorite: (stationId: string) =>
    get().favorites.some(s => s.id === stationId),
}));
