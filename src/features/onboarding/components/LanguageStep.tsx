import React, {useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@shared/theme/useTheme';
import {setLanguage, getSupportedLanguages} from '@shared/i18n';

const LANGUAGES = getSupportedLanguages();

interface LanguageStepProps {
  onNext: () => void;
}

export function LanguageStep({onNext}: LanguageStepProps) {
  const {theme} = useTheme();
  const {i18n, t} = useTranslation();

  const handleSelect = useCallback(
    (code: string) => {
      setLanguage(code);
    },
    [],
  );

  const renderItem = useCallback(
    ({item}: {item: {code: string; name: string}}) => {
      const isActive = i18n.language === item.code;
      return (
        <Pressable
          onPress={() => handleSelect(item.code)}
          style={[
            styles.row,
            {
              backgroundColor: isActive ? theme.colors.primaryLight : theme.colors.surface,
              borderColor: isActive ? theme.colors.primary : theme.colors.border,
            },
          ]}>
          <Text style={[styles.label, {color: theme.colors.text}]}>
            {item.name}
          </Text>
          {isActive && (
            <Icon name="checkmark-circle" size={24} color={theme.colors.primary} />
          )}
        </Pressable>
      );
    },
    [i18n.language, theme, handleSelect],
  );

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={[styles.title, {color: theme.colors.text}]}>
        {t('onboarding.selectLanguage')}
      </Text>
      <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
        {t('onboarding.selectLanguageDesc')}
      </Text>

      {/* Language List */}
      <View style={styles.listContainer}>
        <FlatList
          data={LANGUAGES}
          renderItem={renderItem}
          keyExtractor={item => item.code}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>

      {/* Continue Button */}
      <Pressable
        onPress={onNext}
        style={[styles.button, {backgroundColor: theme.colors.primary}]}>
        <Text style={styles.buttonText}>{t('onboarding.continue')}</Text>
        <Icon name="arrow-forward" size={20} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 24,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 24,
  },
  listContainer: {
    flex: 1,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 32,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
