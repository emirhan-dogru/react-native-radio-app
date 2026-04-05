import {useEffect, useRef} from 'react';
import {AppState, AppStateStatus} from 'react-native';

export function useAppState(onChange?: (state: AppStateStatus) => void) {
  const appState = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      appState.current = nextAppState;
      onChange?.(nextAppState);
    });

    return () => {
      subscription.remove();
    };
  }, [onChange]);

  return appState;
}
