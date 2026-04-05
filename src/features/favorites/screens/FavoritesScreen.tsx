import React, {useCallback} from 'react';
import {FlatList, Text, StyleSheet, ListRenderItem} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {EmptyState} from '@shared/components/ui/EmptyState';
import {StationListItem} from '@features/stations/components/StationListItem';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import {useFavoritesStore} from '../store/favoritesStore';
import type {Station} from '@apptypes/station';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

export function FavoritesScreen() {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const playStation = usePlayerStore(s => s.playStation);
  const favorites = useFavoritesStore(s => s.favorites);

  const handleStationPress = useCallback(
    (station: Station) => {
      playStation(station);
      navigation.navigate('Player', {station});
    },
    [playStation, navigation],
  );

  const renderItem: ListRenderItem<Station> = useCallback(
    ({item}) => (
      <StationListItem station={item} onPress={handleStationPress} showCountry />
    ),
    [handleStationPress],
  );

  const keyExtractor = useCallback((item: Station) => item.id, []);

  return (
    <Screen>
      <Text style={[styles.title, {color: theme.colors.text}]}>
        {t('favorites.title')}
      </Text>
      <FlatList
        data={favorites}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={favorites.length === 0 ? styles.emptyContent : styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title={t('favorites.empty')}
            description={t('favorites.emptyDesc')}
            actionLabel={t('favorites.explore')}
            onAction={() => navigation.navigate('MainTabs', {screen: 'Explore'})}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: '700',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyContent: {
    flex: 1,
  },
});
