import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/native';
import {usePremiumStore} from '../store/premiumStore';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

export function usePremium() {
  const {isPremium} = usePremiumStore();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const requirePremium = useCallback(
    (action: () => void) => {
      if (isPremium) {
        action();
      } else {
        navigation.navigate('Premium');
      }
    },
    [isPremium, navigation],
  );

  return {isPremium, requirePremium};
}
