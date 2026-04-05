import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Dimensions,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import Share from 'react-native-share';
import {usePlayerStore} from '../store/playerStore';
import {useFavoritesStore} from '@features/favorites/store/favoritesStore';
import {usePremium} from '@features/premium/hooks/usePremium';
import {useSleepTimerStore} from '@features/sleep-timer/store/sleepTimerStore';
import {formatDuration} from '@shared/utils/formatters';
import {SleepTimerModal} from '@features/sleep-timer/components/SleepTimerModal';
import {
  CastService,
  useCastState,
  useRemoteMediaClient,
} from '../services/castService';
import type {RootStackScreenProps} from '@apptypes/navigation';

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const IMAGE_SIZE = SCREEN_WIDTH * 0.6;

type Props = RootStackScreenProps<'Player'>;

export function PlayerScreen({route}: Props) {
  const {station} = route.params;
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {isPremium, requirePremium} = usePremium();

  const currentStation = usePlayerStore(s => s.currentStation);
  const isPlaying = usePlayerStore(s => s.isPlaying);
  const isLoading = usePlayerStore(s => s.isLoading);
  const error = usePlayerStore(s => s.error);
  const togglePlayPause = usePlayerStore(s => s.togglePlayPause);
  const playStation = usePlayerStore(s => s.playStation);

  const isFavorite = useFavoritesStore(s => s.isFavorite(station.id));
  const toggleFavorite = useFavoritesStore(s => s.toggleFavorite);

  const sleepTimerActive = useSleepTimerStore(s => s.isActive);
  const sleepTimerRemaining = useSleepTimerStore(s => s.remainingSeconds);
  const [sleepTimerVisible, setSleepTimerVisible] = useState(false);

  const displayStation =
    currentStation?.id === station.id ? currentStation : station;

  const castState = useCastState();
  const castClient = useRemoteMediaClient();
  const isCasting = castState === 'connected';

  const handleCast = useCallback(() => {
    requirePremium(() => {
      if (isCasting && castClient) {
        CastService.loadStation(castClient, displayStation);
      } else {
        CastService.showCastDialog();
      }
    });
  }, [requirePremium, isCasting, castClient, displayStation]);

  const handleShare = useCallback(async () => {
    try {
      await Share.open({
        title: displayStation.name,
        message: `${t('player.nowPlaying')}: ${displayStation.name}${
          displayStation.homepage ? ` - ${displayStation.homepage}` : ''
        }`,
      });
    } catch {
      // User cancelled
    }
  }, [displayStation, t]);

  const handleSleepTimer = useCallback(() => {
    requirePremium(() => {
      setSleepTimerVisible(true);
    });
  }, [requirePremium]);

  const handleRetry = useCallback(() => {
    playStation(station);
  }, [playStation, station]);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="light-content"
      />
      {displayStation.imageUrl ? (
        <Image
          source={{uri: displayStation.imageUrl}}
          style={StyleSheet.absoluteFill}
          blurRadius={50}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, {backgroundColor: '#1E293B'}]} />
      )}
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="dark"
        blurAmount={20}
        reducedTransparencyFallbackColor="#1E293B"
      />

      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={16}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <Icon name="chevron-down" size={28} color="#fff" />
        </Pressable>
        <Text style={styles.headerTitle}>{t('player.nowPlaying')}</Text>
        <View style={{width: 28}} />
      </View>

      {/* Station Image */}
      <View style={styles.imageContainer}>
        {displayStation.imageUrl ? (
          <Image
            source={{uri: displayStation.imageUrl}}
            style={styles.stationImage}
          />
        ) : (
          <View style={[styles.stationImage, styles.imagePlaceholder]}>
            <Icon
              name="radio-outline"
              size={64}
              color="rgba(255,255,255,0.3)"
            />
          </View>
        )}
      </View>

      {/* Station Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.stationName} numberOfLines={2}>
          {displayStation.name}
        </Text>
        <Text style={styles.stationMeta} numberOfLines={1}>
          {(displayStation.tags ?? []).slice(0, 3).join(' \u2022 ') ||
            displayStation.country}
        </Text>
        {sleepTimerActive && (
          <Text style={styles.sleepTimer}>
            {formatDuration(sleepTimerRemaining)}
          </Text>
        )}
      </View>

      {/* Error State */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{t('player.errorDesc')}</Text>
          <Pressable onPress={handleRetry} style={styles.retryButton}>
            <Text style={styles.retryText}>{t('player.retry')}</Text>
          </Pressable>
        </View>
      )}

      {/* Controls */}
      <View style={styles.controls}>
        <Pressable
          onPress={() => toggleFavorite(station)}
          style={styles.controlButton}
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? 'Remove from favorites' : 'Add to favorites'
          }>
          <Icon
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={26}
            color={isFavorite ? '#EF4444' : 'rgba(255,255,255,0.7)'}
          />
        </Pressable>

        <Pressable
          onPress={handleSleepTimer}
          style={styles.controlButton}
          accessibilityRole="button"
          accessibilityLabel={t('player.sleepTimer')}>
          <Icon
            name="moon-outline"
            size={24}
            color={sleepTimerActive ? '#FBBF24' : 'rgba(255,255,255,0.7)'}
          />
          {!isPremium && (
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          )}
        </Pressable>

        {/* Main Play/Pause Button */}
        <Pressable
          onPress={togglePlayPause}
          style={styles.mainPlayButton}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}>
          {isLoading ? (
            <ActivityIndicator color="#1E293B" size={32} />
          ) : (
            <Icon
              name={isPlaying ? 'pause' : 'play'}
              size={32}
              color="#1E293B"
            />
          )}
        </Pressable>

        <Pressable
          onPress={handleShare}
          style={styles.controlButton}
          accessibilityRole="button"
          accessibilityLabel={t('player.share')}>
          <Icon
            name="share-outline"
            size={24}
            color="rgba(255,255,255,0.7)"
          />
        </Pressable>

        <Pressable
          onPress={handleCast}
          style={styles.controlButton}
          accessibilityRole="button"
          accessibilityLabel={t('player.cast')}>
          <Icon
            name="tv-outline"
            size={24}
            color={isCasting ? '#3B82F6' : 'rgba(255,255,255,0.7)'}
          />
          {!isPremium && (
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PRO</Text>
            </View>
          )}
        </Pressable>
      </View>

      <SleepTimerModal
        visible={sleepTimerVisible}
        onClose={() => setSleepTimerVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 8,
  },
  headerTitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '500',
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 24,
  },
  stationImage: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  imagePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 32,
  },
  stationName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  stationMeta: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  sleepTimer: {
    color: '#FBBF24',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 12,
  },
  errorContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  errorText: {
    color: '#F87171',
    fontSize: 13,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  retryText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
    marginBottom: 60,
    paddingHorizontal: 20,
    gap: 16,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainPlayButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 8,
  },
  proBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#F59E0B',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  proBadgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: '700',
  },
});
