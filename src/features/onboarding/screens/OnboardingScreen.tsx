import React, {useState, useCallback} from 'react';
import {View, StyleSheet, StatusBar} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '@shared/theme/useTheme';
import {useOnboardingStore} from '../store/onboardingStore';
import {LanguageStep} from '../components/LanguageStep';
import {CountryStep} from '../components/CountryStep';
import {PremiumStep} from '../components/PremiumStep';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

type Step = 'language' | 'country' | 'premium';

export function OnboardingScreen() {
  const {theme} = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {setComplete, setUserCountry} = useOnboardingStore();
  
  const [step, setStep] = useState<Step>('language');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const handleLanguageNext = useCallback(() => {
    setStep('country');
  }, []);

  const handleCountryNext = useCallback(() => {
    if (selectedCountry) {
      setUserCountry(selectedCountry);
    }
    setStep('premium');
  }, [selectedCountry, setUserCountry]);

  const handleCountryBack = useCallback(() => {
    setStep('language');
  }, []);

  const handlePremiumBack = useCallback(() => {
    setStep('country');
  }, []);

  const handleSubscribe = useCallback(() => {
    setComplete(true);
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs'}, {name: 'Premium'}],
    });
  }, [navigation, setComplete]);

  const handleSkip = useCallback(() => {
    setComplete(true);
    navigation.reset({
      index: 0,
      routes: [{name: 'MainTabs'}],
    });
  }, [navigation, setComplete]);

  // Progress indicator
  const stepIndex = step === 'language' ? 0 : step === 'country' ? 1 : 2;

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={theme.dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        {[0, 1, 2].map(i => (
          <View
            key={i}
            style={[
              styles.progressDot,
              {
                backgroundColor: i <= stepIndex ? theme.colors.primary : theme.colors.border,
                flex: i === stepIndex ? 2 : 1,
              },
            ]}
          />
        ))}
      </View>

      {/* Steps */}
      {step === 'language' && <LanguageStep onNext={handleLanguageNext} />}
      {step === 'country' && (
        <CountryStep
          selectedCountry={selectedCountry}
          onSelect={setSelectedCountry}
          onNext={handleCountryNext}
          onBack={handleCountryBack}
        />
      )}
      {step === 'premium' && (
        <PremiumStep
          onSubscribe={handleSubscribe}
          onSkip={handleSkip}
          onBack={handlePremiumBack}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 8,
    gap: 8,
  },
  progressDot: {
    height: 4,
    borderRadius: 2,
  },
});
