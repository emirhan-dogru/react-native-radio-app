import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {Skeleton} from '@shared/components/ui/Skeleton';
import {GenreChip} from '../components/GenreChip';
import {useTheme} from '@shared/theme/useTheme';
import {useCountries, useTags} from '../hooks/useStations';
import {countryCodeToFlag, formatNumber} from '@shared/utils/formatters';
import type {Country, Genre} from '@apptypes/station';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

type Tab = 'countries' | 'genres';

export function ExploreScreen() {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [activeTab, setActiveTab] = useState<Tab>('countries');

  const countries = useCountries();
  const tags = useTags();

  const handleCountryPress = useCallback(
    (country: Country) => {
      navigation.navigate('StationsByCountry', {
        countryCode: country.code,
        countryName: country.name,
      });
    },
    [navigation],
  );

  const handleGenrePress = useCallback(
    (genre: Genre) => {
      navigation.navigate('StationsByGenre', {
        tag: genre.name,
        tagName: genre.name,
      });
    },
    [navigation],
  );

  const renderCountryItem: ListRenderItem<Country> = useCallback(
    ({item}) => (
      <Pressable
        onPress={() => handleCountryPress(item)}
        style={[styles.countryItem, {backgroundColor: theme.colors.surface}]}
        accessibilityRole="button"
        accessibilityLabel={`${item.name}, ${item.stationCount} stations`}>
        <Text style={styles.flag}>{countryCodeToFlag(item.code)}</Text>
        <View style={styles.countryInfo}>
          <Text style={[styles.countryName, {color: theme.colors.text}]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.countryStations, {color: theme.colors.textSecondary}]}>
            {formatNumber(item.stationCount)} {t('explore.stations', {count: item.stationCount})}
          </Text>
        </View>
      </Pressable>
    ),
    [handleCountryPress, theme, t],
  );

  const countryKeyExtractor = useCallback((item: Country) => item.code, []);
  const genreKeyExtractor = useCallback((item: Genre) => item.name, []);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.title, {color: theme.colors.text}]}>
          {t('explore.title')}
        </Text>
      </View>

      {/* Tabs */}
      <View style={[styles.tabs, {borderBottomColor: theme.colors.border}]}>
        {(['countries', 'genres'] as Tab[]).map(tab => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab && {borderBottomColor: theme.colors.primary, borderBottomWidth: 2},
            ]}>
            <Text
              style={[
                styles.tabText,
                {color: activeTab === tab ? theme.colors.primary : theme.colors.textSecondary},
              ]}>
              {t(`explore.${tab}`)}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Countries Tab */}
      {activeTab === 'countries' && (
        <>
          {countries.isLoading ? (
            <View style={styles.skeletonGrid}>
              {Array.from({length: 12}).map((_, i) => (
                <Skeleton key={i} width="47%" height={64} borderRadius={12} style={{marginBottom: 8}} />
              ))}
            </View>
          ) : (
            <FlatList
              data={countries.data}
              renderItem={renderCountryItem}
              keyExtractor={countryKeyExtractor}
              numColumns={2}
              columnWrapperStyle={styles.countryRow}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </>
      )}

      {/* Genres Tab */}
      {activeTab === 'genres' && (
        <>
          {tags.isLoading ? (
            <View style={styles.skeletonGenres}>
              {Array.from({length: 20}).map((_, i) => (
                <Skeleton key={i} width={100} height={40} borderRadius={20} style={{marginRight: 8, marginBottom: 8}} />
              ))}
            </View>
          ) : (
            <FlatList
              data={tags.data}
              renderItem={({item}: {item: Genre}) => (
                <GenreChip genre={item} onPress={handleGenrePress} />
              )}
              keyExtractor={genreKeyExtractor}
              numColumns={3}
              contentContainerStyle={styles.genreContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginRight: 8,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  listContent: {
    padding: 12,
    paddingBottom: 100,
  },
  countryRow: {
    gap: 8,
  },
  countryItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  flag: {
    fontSize: 28,
    marginRight: 10,
  },
  countryInfo: {
    flex: 1,
  },
  countryName: {
    fontSize: 14,
    fontWeight: '600',
  },
  countryStations: {
    fontSize: 11,
    marginTop: 2,
  },
  genreContent: {
    padding: 16,
    paddingBottom: 100,
  },
  skeletonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    gap: 8,
  },
  skeletonGenres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
  },
});
