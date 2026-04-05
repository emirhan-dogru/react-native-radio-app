import {create} from 'zustand';
import {storage} from '@shared/services/storageService';

const ONBOARDING_COMPLETE_KEY = 'onboarding_complete';
const USER_COUNTRY_KEY = 'user_country';

interface OnboardingState {
  isComplete: boolean;
  userCountry: string | null;
  setComplete: (complete: boolean) => void;
  setUserCountry: (countryCode: string) => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  isComplete: storage.getBoolean(ONBOARDING_COMPLETE_KEY) ?? false,
  userCountry: storage.getString(USER_COUNTRY_KEY) ?? null,

  setComplete: (complete: boolean) => {
    storage.set(ONBOARDING_COMPLETE_KEY, complete);
    set({isComplete: complete});
  },

  setUserCountry: (countryCode: string) => {
    storage.set(USER_COUNTRY_KEY, countryCode);
    set({userCountry: countryCode});
  },

  reset: () => {
    storage.delete(ONBOARDING_COMPLETE_KEY);
    storage.delete(USER_COUNTRY_KEY);
    set({isComplete: false, userCountry: null});
  },
}));

export function getUserCountry(): string | null {
  return storage.getString(USER_COUNTRY_KEY) ?? null;
}
