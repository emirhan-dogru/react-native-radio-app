import React, {useCallback} from 'react';
import {Text, Pressable, StyleSheet} from 'react-native';
import {useTheme} from '@shared/theme/useTheme';
import {formatNumber} from '@shared/utils/formatters';
import type {Genre} from '@apptypes/station';

interface GenreChipProps {
  genre: Genre;
  onPress: (genre: Genre) => void;
}

export const GenreChip = React.memo(function GenreChip({
  genre,
  onPress,
}: GenreChipProps) {
  const {theme} = useTheme();

  const handlePress = useCallback(() => {
    onPress(genre);
  }, [genre, onPress]);

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.container, {backgroundColor: theme.colors.surfaceVariant}]}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${genre.name} stations`}>
      <Text style={[styles.name, {color: theme.colors.text}]}>
        {genre.name}
      </Text>
      <Text style={[styles.count, {color: theme.colors.textSecondary}]}>
        {formatNumber(genre.stationCount)}
      </Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    gap: 6,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  count: {
    fontSize: 11,
  },
});
