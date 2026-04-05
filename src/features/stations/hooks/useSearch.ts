import {useQuery} from '@tanstack/react-query';
import {RadioBrowserAPI} from '../api/radioBrowserApi';
import {useDebounce} from '@shared/hooks/useDebounce';
import {useRef, useEffect} from 'react';

export function useStationSearch(query: string) {
  const debouncedQuery = useDebounce(query, 400);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, [debouncedQuery]);

  return useQuery({
    queryKey: ['stations', 'search', debouncedQuery],
    queryFn: () => {
      abortRef.current?.abort();
      abortRef.current = new AbortController();
      return RadioBrowserAPI.searchStations(
        debouncedQuery,
        {limit: 50},
        abortRef.current.signal,
      );
    },
    enabled: debouncedQuery.length >= 2,
    staleTime: 5 * 60 * 1000,
  });
}
