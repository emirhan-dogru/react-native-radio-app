import React, {useCallback} from 'react';
import {View, Text, Image, Pressable, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import {useFavoritesStore} from '@features/favorites/store/favoritesStore';
import type {Station} from '@apptypes/station';

interface StationListItemProps {
  station: Station;
  onPress: (station: Station) => void;
  showFavorite?: boolean;
  showCountry?: boolean;
}

export const StationListItem = React.memo(function StationListItem({
  station,
  onPress,
  showFavorite = true,
  showCountry = false,
}: StationListItemProps) {
  const {theme} = useTheme();
  const currentStation = usePlayerStore(s => s.currentStation);
  const isPlaying = usePlayerStore(s => s.isPlaying);
  const isFavorite = useFavoritesStore(s => s.isFavorite(station.id));
  const toggleFavorite = useFavoritesStore(s => s.toggleFavorite);

  const isActive = currentStation?.id === station.id;

  const handlePress = useCallback(() => {
    onPress(station);
  }, [station, onPress]);

  const handleFavorite = useCallback(() => {
    toggleFavorite(station);
  }, [station, toggleFavorite]);

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.container,
        {backgroundColor: isActive ? theme.colors.primaryLight : 'transparent'},
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Play ${station.name}`}>
      {station.imageUrl ? (
        <Image source={{uri: station.imageUrl}} style={styles.image} />
      ) : (
        <View
          style={[styles.image, {backgroundColor: theme.colors.surfaceVariant}]}>
          <Icon
            name="radio-outline"
            size={20}
            color={theme.colors.textTertiary}
          />
        </View>
      )}

      <View style={styles.info}>
        <Text
          style={[
            styles.name,
            {color: isActive ? theme.colors.primary : theme.colors.text},
          ]}
          numberOfLines={1}>
          {station.name}
        </Text>
        <Text
          style={[styles.meta, {color: theme.colors.textSecondary}]}
          numberOfLines={1}>
          {showCountry && station.country
            ? `${station.country} • `
            : ''}
          {station.tags.slice(0, 2).join(', ') || station.language}
        </Text>
      </View>

      {isActive && isPlaying && (
        <Icon
          name="musical-notes"
          size={18}
          color={theme.colors.primary}
          style={styles.playingIcon}
        />
      )}

      {showFavorite && (
        <Pressable
          onPress={handleFavorite}
          hitSlop={12}
          style={styles.favoriteButton}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          <Icon
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={20}
            color={isFavorite ? '#EF4444' : theme.colors.textTertiary}
          />
        </Pressable>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 8,
    marginVertical: 2,
  },
  image: {
    width: 48,
    height: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
    marginTop: 2,
  },
  playingIcon: {
    marginRight: 8,
  },
  favoriteButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
