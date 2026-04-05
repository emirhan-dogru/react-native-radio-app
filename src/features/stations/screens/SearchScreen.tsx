import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  ListRenderItem,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {EmptyState} from '@shared/components/ui/EmptyState';
import {Skeleton} from '@shared/components/ui/Skeleton';
import {StationListItem} from '../components/StationListItem';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import {useStationSearch} from '../hooks/useSearch';
import {StorageService} from '@shared/services/storageService';
import type {Station} from '@apptypes/station';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

const RECENT_SEARCHES_KEY = 'recent_searches';
const MAX_RECENT = 10;

function getRecentSearches(): Station[] {
  return StorageService.getObject<Station[]>(RECENT_SEARCHES_KEY) ?? [];
}

function addRecentSearch(station: Station): void {
  const recent = getRecentSearches().filter(s => s.id !== station.id);
  recent.unshift(station);
  StorageService.setObject(RECENT_SEARCHES_KEY, recent.slice(0, MAX_RECENT));
}

function clearRecentSearches(): void {
  StorageService.delete(RECENT_SEARCHES_KEY);
}

export function SearchScreen() {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const playStation = usePlayerStore(s => s.playStation);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<Station[]>(getRecentSearches);
  const {data: results, isLoading} = useStationSearch(query);

  const handleStationPress = useCallback(
    (station: Station) => {
      addRecentSearch(station);
      setRecentSearches(getRecentSearches());
      playStation(station);
      navigation.navigate('Player', {station});
    },
    [playStation, navigation],
  );

  const handleClearRecent = useCallback(() => {
    clearRecentSearches();
    setRecentSearches([]);
  }, []);

  const renderItem: ListRenderItem<Station> = useCallback(
    ({item}) => (
      <StationListItem station={item} onPress={handleStationPress} showCountry />
    ),
    [handleStationPress],
  );

  const keyExtractor = useCallback((item: Station) => item.id, []);

  const showResults = query.length >= 2;
  const showRecent = !showResults && recentSearches.length > 0;

  return (
    <Screen>
      {/* Header */}
      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <TextInput
          style={[styles.input, {color: theme.colors.text, backgroundColor: theme.colors.surfaceVariant}]}
          placeholder={t('search.placeholder')}
          placeholderTextColor={theme.colors.textTertiary}
          value={query}
          onChangeText={setQuery}
          autoFocus
          returnKeyType="search"
        />
      </View>

      {/* Loading */}
      {showResults && isLoading && (
        <View style={styles.skeletonList}>
          {Array.from({length: 6}).map((_, i) => (
            <Skeleton key={i} width="100%" height={68} borderRadius={12} style={{marginBottom: 8}} />
          ))}
        </View>
      )}

      {/* Results */}
      {showResults && !isLoading && results && (
        <FlatList
          data={results}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="search-outline"
              title={t('search.noResults')}
              description={t('search.noResultsDesc')}
            />
          }
        />
      )}

      {/* Min chars hint */}
      {query.length > 0 && query.length < 2 && (
        <View style={styles.hintContainer}>
          <Text style={[styles.hintText, {color: theme.colors.textSecondary}]}>
            {t('search.minChars')}
          </Text>
        </View>
      )}

      {/* Recent Searches */}
      {showRecent && (
        <View style={styles.recentContainer}>
          <View style={styles.recentHeader}>
            <Text style={[styles.recentTitle, {color: theme.colors.text}]}>
              {t('search.recent')}
            </Text>
            <Pressable onPress={handleClearRecent}>
              <Text style={[styles.clearText, {color: theme.colors.primary}]}>
                {t('search.clearAll')}
              </Text>
            </Pressable>
          </View>
          <FlatList
            data={recentSearches}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            contentContainerStyle={styles.listContent}
          />
        </View>
      )}

      {/* Empty state when no query and no recent */}
      {!showResults && !showRecent && (
        <EmptyState
          icon="search-outline"
          title={t('search.title')}
          description={t('search.placeholder')}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 100,
  },
  skeletonList: {
    padding: 16,
  },
  hintContainer: {
    alignItems: 'center',
    paddingTop: 40,
  },
  hintText: {
    fontSize: 14,
  },
  recentContainer: {
    flex: 1,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  clearText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
