import React, {useCallback, useState, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTranslation} from 'react-i18next';
import {useTheme} from '@shared/theme/useTheme';
import {useCountries} from '@features/stations/hooks/useStations';
import {countryCodeToFlag, formatNumber} from '@shared/utils/formatters';
import {Skeleton} from '@shared/components/ui/Skeleton';
import type {Country} from '@apptypes/station';

interface CountryStepProps {
  selectedCountry: string | null;
  onSelect: (countryCode: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function CountryStep({selectedCountry, onSelect, onNext, onBack}: CountryStepProps) {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const countries = useCountries();
  const [search, setSearch] = useState('');

  const filteredCountries = useMemo(() => {
    if (!countries.data) return [];
    if (!search.trim()) return countries.data;
    const query = search.toLowerCase();
    return countries.data.filter(c => 
      c.name.toLowerCase().includes(query)
    );
  }, [countries.data, search]);

  const renderItem = useCallback(
    ({item}: {item: Country}) => {
      const isActive = selectedCountry === item.code;
      return (
        <Pressable
          onPress={() => onSelect(item.code)}
          style={[
            styles.row,
            {
              backgroundColor: isActive ? theme.colors.primaryLight : theme.colors.surface,
              borderColor: isActive ? theme.colors.primary : theme.colors.border,
            },
          ]}>
          <Text style={styles.flag}>{countryCodeToFlag(item.code)}</Text>
          <View style={styles.countryInfo}>
            <Text style={[styles.countryName, {color: theme.colors.text}]} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={[styles.stationCount, {color: theme.colors.textSecondary}]}>
              {formatNumber(item.stationCount)} {t('explore.stations', {count: item.stationCount})}
            </Text>
          </View>
          {isActive && (
            <Icon name="checkmark-circle" size={24} color={theme.colors.primary} />
          )}
        </Pressable>
      );
    },
    [selectedCountry, theme, t, onSelect],
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={16} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
      </View>

      {/* Title */}
      <Text style={[styles.title, {color: theme.colors.text}]}>
        {t('onboarding.selectCountry')}
      </Text>
      <Text style={[styles.subtitle, {color: theme.colors.textSecondary}]}>
        {t('onboarding.selectCountryDesc')}
      </Text>

      {/* Search */}
      <View style={[styles.searchContainer, {backgroundColor: theme.colors.surface, borderColor: theme.colors.border}]}>
        <Icon name="search" size={20} color={theme.colors.textSecondary} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder={t('explore.searchCountries')}
          placeholderTextColor={theme.colors.textTertiary}
          style={[styles.searchInput, {color: theme.colors.text}]}
        />
        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')} hitSlop={8}>
            <Icon name="close-circle" size={20} color={theme.colors.textSecondary} />
          </Pressable>
        )}
      </View>

      {/* Country List */}
      <View style={styles.listContainer}>
        {countries.isLoading ? (
          <View style={styles.skeletonContainer}>
            {Array.from({length: 8}).map((_, i) => (
              <Skeleton key={i} width="100%" height={64} borderRadius={12} style={{marginBottom: 8}} />
            ))}
          </View>
        ) : (
          <FlatList
            data={filteredCountries}
            renderItem={renderItem}
            keyExtractor={item => item.code}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {/* Continue Button */}
      <Pressable
        onPress={onNext}
        disabled={!selectedCountry}
        style={[
          styles.button,
          {
            backgroundColor: selectedCountry ? theme.colors.primary : theme.colors.border,
          },
        ]}>
        <Text style={[styles.buttonText, {opacity: selectedCountry ? 1 : 0.6}]}>
          {t('onboarding.continue')}
        </Text>
        <Icon name="arrow-forward" size={20} color="#fff" style={{opacity: selectedCountry ? 1 : 0.6}} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    marginBottom: 16,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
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
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    padding: 0,
  },
  listContainer: {
    flex: 1,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  skeletonContainer: {
    paddingTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 8,
  },
  flag: {
    fontSize: 28,
    marginRight: 12,
  },
  countryInfo: {
    flex: 1,
  },
  countryName: {
    fontSize: 15,
    fontWeight: '600',
  },
  stationCount: {
    fontSize: 12,
    marginTop: 2,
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
