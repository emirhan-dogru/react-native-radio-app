import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  Pressable,
  RefreshControl,
  StyleSheet,
  NativeModules,
  Platform,
  ListRenderItem,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {Screen} from '@shared/components/layout/Screen';
import {Skeleton} from '@shared/components/ui/Skeleton';
import {StationCard} from '../components/StationCard';
import {StationListItem} from '../components/StationListItem';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import {useTrendingStations, useTopVotedStations, useStationsByCountry} from '../hooks/useStations';
import {useOnboardingStore} from '@features/onboarding/store/onboardingStore';
import {countryCodeToFlag} from '@shared/utils/formatters';
import {BannerAdComponent} from '@features/ads/components/BannerAd';
import type {Station} from '@apptypes/station';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '@apptypes/navigation';

function getDeviceCountryCode(): string {
  let locale = 'en_US';
  try {
    if (Platform.OS === 'android') {
      locale = NativeModules.I18nManager?.localeIdentifier ?? 'en_US';
    }
  } catch {}

  const parts = locale.split(/[_-]/);
  return parts.length > 1 ? parts[1]!.toUpperCase() : 'US';
}

export function HomeScreen() {
  const {theme} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const playStation = usePlayerStore(s => s.playStation);
  const userCountry = useOnboardingStore(s => s.userCountry);

  // Onboarding'de seçilen ülke varsa onu kullan, yoksa cihaz locale'inden al
  const countryCode = useMemo(() => userCountry ?? getDeviceCountryCode(), [userCountry]);

  // Ülkeye göre trend ve popüler istasyonları çek
  const trending = useTrendingStations(countryCode);
  const popular = useTopVotedStations(countryCode);
  const countryStations = useStationsByCountry(countryCode);

  const allCountryStations = useMemo(
    () => countryStations.data?.pages.flat() ?? [],
    [countryStations.data],
  );

  const isRefreshing = trending.isRefetching || popular.isRefetching || countryStations.isRefetching;

  const handleRefresh = useCallback(() => {
    trending.refetch();
    popular.refetch();
    countryStations.refetch();
  }, [trending, popular, countryStations]);

  const handleStationPress = useCallback(
    (station: Station) => {
      playStation(station);
      navigation.navigate('Player', {station});
    },
    [playStation, navigation],
  );

  const renderCarouselItem: ListRenderItem<Station> = useCallback(
    ({item}) => <StationCard station={item} onPress={handleStationPress} />,
    [handleStationPress],
  );

  const carouselKeyExtractor = useCallback((item: Station) => item.id, []);

  // Ülke bayrağı
  const countryFlag = countryCodeToFlag(countryCode);

  return (
    <Screen>
      {/* Header */}
      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.appTitle, {color: theme.colors.text}]}>NetRadyo</Text>
          <Text style={styles.countryFlag}>{countryFlag}</Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Search')}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Search">
          <Icon name="search" size={24} color={theme.colors.text} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        onScroll={({nativeEvent}) => {
          const {layoutMeasurement, contentOffset, contentSize} = nativeEvent;
          const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 300;
          if (isCloseToBottom && countryStations.hasNextPage && !countryStations.isFetchingNextPage) {
            countryStations.fetchNextPage();
          }
        }}
        scrollEventThrottle={400}>
        {/* Trending Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            {t('home.trending')} 🔥
          </Text>
          {trending.isLoading ? (
            <View style={styles.skeletonRow}>
              {[0, 1, 2].map(i => (
                <Skeleton key={i} width={140} height={190} borderRadius={12} style={{marginRight: 12}} />
              ))}
            </View>
          ) : (
            <FlatList
              data={trending.data}
              renderItem={renderCarouselItem}
              keyExtractor={carouselKeyExtractor}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
              nestedScrollEnabled
            />
          )}
        </View>

        {/* Popular Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            {t('home.popular')} ⭐
          </Text>
          {popular.isLoading ? (
            <View style={styles.skeletonRow}>
              {[0, 1, 2].map(i => (
                <Skeleton key={i} width={140} height={190} borderRadius={12} style={{marginRight: 12}} />
              ))}
            </View>
          ) : (
            <FlatList
              data={popular.data}
              renderItem={renderCarouselItem}
              keyExtractor={carouselKeyExtractor}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.carouselContent}
              nestedScrollEnabled
            />
          )}
        </View>

        <BannerAdComponent />

        {/* All Country Stations */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
            {countryFlag} {t('home.yourCountry')}
          </Text>
          {countryStations.isLoading ? (
            <View style={styles.skeletonList}>
              {[0, 1, 2, 3, 4].map(i => (
                <Skeleton key={i} width="100%" height={68} borderRadius={12} style={{marginBottom: 8, marginHorizontal: 8}} />
              ))}
            </View>
          ) : (
            <>
              {allCountryStations.map(station => (
                <StationListItem
                  key={station.id}
                  station={station}
                  onPress={handleStationPress}
                />
              ))}
              {countryStations.isFetchingNextPage && (
                <View style={styles.loadingMore}>
                  <ActivityIndicator size="small" color={theme.colors.primary} />
                </View>
              )}
            </>
          )}
        </View>

        <View style={{height: 100}} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  countryFlag: {
    fontSize: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  carouselContent: {
    paddingHorizontal: 20,
  },
  skeletonRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  skeletonList: {
    paddingHorizontal: 12,
  },
  loadingMore: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
