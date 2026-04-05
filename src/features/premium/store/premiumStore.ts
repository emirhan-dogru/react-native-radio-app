import {create} from 'zustand';
import {StorageService} from '@shared/services/storageService';

const PREMIUM_KEY = 'is_premium';

interface PremiumState {
  isPremium: boolean;
  loadPremiumStatus: () => void;
  setPremium: (value: boolean) => void;
}

export const usePremiumStore = create<PremiumState>(set => ({
  isPremium: false,
  loadPremiumStatus: () => {
    const stored = StorageService.getBoolean(PREMIUM_KEY, false);
    set({isPremium: stored});
  },
  setPremium: (value: boolean) => {
    StorageService.setBoolean(PREMIUM_KEY, value);
    set({isPremium: value});
  },
}));
