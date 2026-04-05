import React, {useCallback} from 'react';
import {View, Text, Image, Pressable, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import type {Station} from '@apptypes/station';

interface StationCardProps {
  station: Station;
  onPress: (station: Station) => void;
}

export const StationCard = React.memo(function StationCard({
  station,
  onPress,
}: StationCardProps) {
  const {theme} = useTheme();
  const currentStation = usePlayerStore(s => s.currentStation);
  const isPlaying = usePlayerStore(s => s.isPlaying);
  const isCurrentlyPlaying = currentStation?.id === station.id && isPlaying;

  const handlePress = useCallback(() => {
    onPress(station);
  }, [station, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.container, {backgroundColor: theme.colors.card}]}
      accessibilityRole="button"
      accessibilityLabel={`Play ${station.name}`}>
      <View style={styles.imageContainer}>
        {station.imageUrl ? (
          <Image source={{uri: station.imageUrl}} style={styles.image} />
        ) : (
          <View style={[styles.image, {backgroundColor: theme.colors.surfaceVariant}]}>
            <Icon name="radio-outline" size={28} color={theme.colors.textTertiary} />
          </View>
        )}
        {isCurrentlyPlaying && (
          <View style={styles.playingOverlay}>
            <Icon name="musical-notes" size={20} color="#fff" />
          </View>
        )}
      </View>
      <Text
        style={[styles.name, {color: theme.colors.text}]}
        numberOfLines={2}>
        {station.name}
      </Text>
      <Text
        style={[styles.genre, {color: theme.colors.textSecondary}]}
        numberOfLines={1}>
        {station.tags.slice(0, 1).join('') || station.country}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    width: 140,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(59, 130, 246, 0.6)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  genre: {
    fontSize: 11,
    marginTop: 2,
    paddingHorizontal: 4,
    marginBottom: 8,
  },
});
