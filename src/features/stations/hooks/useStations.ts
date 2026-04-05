import {useQuery, useInfiniteQuery} from '@tanstack/react-query';
import {RadioBrowserAPI} from '../api/radioBrowserApi';

export function useTrendingStations(countryCode?: string) {
  return useQuery({
    queryKey: ['stations', 'trending', countryCode ?? 'global'],
    queryFn: () => RadioBrowserAPI.getTrending(30, countryCode),
    staleTime: 10 * 60 * 1000,
  });
}

export function useTopVotedStations(countryCode?: string) {
  return useQuery({
    queryKey: ['stations', 'topVoted', countryCode ?? 'global'],
    queryFn: () => RadioBrowserAPI.getTopVoted(30, countryCode),
    staleTime: 10 * 60 * 1000,
  });
}

export function useStationsByCountry(countryCode: string) {
  return useInfiniteQuery({
    queryKey: ['stations', 'byCountry', countryCode],
    queryFn: ({pageParam = 0}) =>
      RadioBrowserAPI.getStationsByCountry(countryCode, {
        limit: 30,
        offset: pageParam as number,
      }),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 30 ? allPages.length * 30 : undefined,
    initialPageParam: 0,
    enabled: !!countryCode,
  });
}

export function useStationsByTag(tag: string) {
  return useInfiniteQuery({
    queryKey: ['stations', 'byTag', tag],
    queryFn: ({pageParam = 0}) =>
      RadioBrowserAPI.getStationsByTag(tag, {
        limit: 30,
        offset: pageParam as number,
      }),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 30 ? allPages.length * 30 : undefined,
    initialPageParam: 0,
    enabled: !!tag,
  });
}

export function useCountries() {
  return useQuery({
    queryKey: ['countries'],
    queryFn: () => RadioBrowserAPI.getCountries(),
    staleTime: 60 * 60 * 1000,
  });
}

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: () => RadioBrowserAPI.getTags(200),
    staleTime: 60 * 60 * 1000,
  });
}
