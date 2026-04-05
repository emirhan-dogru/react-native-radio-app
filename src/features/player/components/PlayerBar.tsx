import React, {useCallback} from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Animated, {FadeInDown, FadeOutDown} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {usePlayerStore} from '../store/playerStore';
import {useTheme} from '@shared/theme/useTheme';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

export const PlayerBar = React.memo(function PlayerBar() {
  const {theme} = useTheme();
  const currentStation = usePlayerStore(s => s.currentStation);
  const isPlaying = usePlayerStore(s => s.isPlaying);
  const isLoading = usePlayerStore(s => s.isLoading);
  const togglePlayPause = usePlayerStore(s => s.togglePlayPause);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const openFullPlayer = useCallback(() => {
    if (currentStation) {
      navigation.navigate('Player', {station: currentStation});
    }
  }, [currentStation, navigation]);

  if (!currentStation) {
    return null;
  }

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOutDown.duration(200)}>
      <Pressable
        onPress={openFullPlayer}
        style={[styles.container, {backgroundColor: theme.colors.playerBar}]}
        accessibilityRole="button"
        accessibilityLabel={`Now playing: ${currentStation.name}`}>
        {currentStation.imageUrl ? (
          <Image
            source={{uri: currentStation.imageUrl}}
            style={styles.image}
          />
        ) : (
          <View style={[styles.image, styles.imagePlaceholder]}>
            <Icon
              name="radio-outline"
              size={20}
              color="rgba(255,255,255,0.4)"
            />
          </View>
        )}
        <View style={styles.info}>
          <Text
            style={[styles.title, {color: theme.colors.playerBarText}]}
            numberOfLines={1}>
            {currentStation.name}
          </Text>
          <Text
            style={[
              styles.subtitle,
              {color: theme.colors.playerBarTextSecondary},
            ]}
            numberOfLines={1}>
            {currentStation.tags.slice(0, 2).join(', ') ||
              currentStation.country}
          </Text>
        </View>
        <Pressable
          onPress={togglePlayPause}
          style={styles.playButton}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}>
          {isLoading ? (
            <ActivityIndicator color="#fff" size={22} />
          ) : (
            <Icon
              name={isPlaying ? 'pause' : 'play'}
              size={22}
              color="#fff"
            />
          )}
        </Pressable>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    marginBottom: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 11,
    marginTop: 2,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
