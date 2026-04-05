import React, {useCallback, useMemo} from 'react';
import {View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator, ListRenderItem} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Screen} from '@shared/components/layout/Screen';
import {StationListItem} from '../components/StationListItem';
import {Skeleton} from '@shared/components/ui/Skeleton';
import {useTheme} from '@shared/theme/useTheme';
import {usePlayerStore} from '@features/player/store/playerStore';
import {useStationsByTag} from '../hooks/useStations';
import type {Station} from '@apptypes/station';
import type {RootStackScreenProps, RootStackParamList} from '@apptypes/navigation';

type Props = RootStackScreenProps<'StationsByGenre'>;

export function StationsByGenreScreen({route}: Props) {
  const {tag, tagName} = route.params;
  const {theme} = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const playStation = usePlayerStore(s => s.playStation);

  const {data, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage} =
    useStationsByTag(tag);

  const stations = useMemo(() => data?.pages.flat() ?? [], [data]);

  const handleStationPress = useCallback(
    (station: Station) => {
      playStation(station);
      navigation.navigate('Player', {station});
    },
    [playStation, navigation],
  );

  const renderItem: ListRenderItem<Station> = useCallback(
    ({item}) => <StationListItem station={item} onPress={handleStationPress} showCountry />,
    [handleStationPress],
  );

  const keyExtractor = useCallback((item: Station) => item.id, []);

  return (
    <Screen>
      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
          <Icon name="arrow-back" size={24} color={theme.colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          {tagName}
        </Text>
        <View style={{width: 24}} />
      </View>

      {isLoading ? (
        <View style={styles.skeletonList}>
          {Array.from({length: 8}).map((_, i) => (
            <Skeleton key={i} width="100%" height={68} borderRadius={12} style={{marginBottom: 8}} />
          ))}
        </View>
      ) : (
        <FlatList
          data={stations}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          onEndReached={() => {
            if (hasNextPage) {fetchNextPage();}
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? <ActivityIndicator style={styles.footer} /> : null
          }
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  skeletonList: {
    padding: 16,
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    paddingVertical: 20,
  },
});
