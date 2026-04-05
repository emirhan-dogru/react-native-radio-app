import {radioApi} from '@shared/services/httpClient';
import type {RadioBrowserStation, Station, Country, Genre} from '@apptypes/station';

function normalizeStation(raw: RadioBrowserStation): Station {
  return {
    id: raw.stationuuid,
    name: raw.name.trim(),
    streamUrl: raw.url_resolved || raw.url,
    imageUrl: raw.favicon || '',
    country: raw.country,
    countryCode: raw.countrycode,
    language: raw.language,
    tags: raw.tags
      ? raw.tags
          .split(',')
          .map(t => t.trim())
          .filter(Boolean)
      : [],
    codec: raw.codec,
    bitrate: raw.bitrate,
    votes: raw.votes,
    clickCount: raw.clickcount,
    clickTrend: raw.clicktrend,
    isOnline: raw.lastcheckok === 1,
    homepage: raw.homepage,
  };
}

function normalizeMany(data: RadioBrowserStation[]): Station[] {
  return data
    .filter(s => s.lastcheckok === 1 && s.name.trim().length > 0)
    .map(normalizeStation);
}

export const RadioBrowserAPI = {
  async getStationsByCountry(
    countryCode: string,
    params?: {limit?: number; offset?: number; order?: string; reverse?: boolean},
  ): Promise<Station[]> {
    const {data} = await radioApi.get<RadioBrowserStation[]>(
      `/stations/bycountrycodeexact/${countryCode}`,
      {
        params: {
          hidebroken: true,
          limit: params?.limit ?? 100,
          offset: params?.offset ?? 0,
          order: params?.order ?? 'clickcount',
          reverse: params?.reverse ?? true,
        },
      },
    );
    return normalizeMany(data);
  },

  async searchStations(
    query: string,
    params?: {limit?: number; offset?: number},
    signal?: AbortSignal,
  ): Promise<Station[]> {
    const {data} = await radioApi.get<RadioBrowserStation[]>(
      '/stations/search',
      {
        params: {
          name: query,
          nameExact: false,
          hidebroken: true,
          limit: params?.limit ?? 50,
          offset: params?.offset ?? 0,
          order: 'clickcount',
          reverse: true,
        },
        signal,
      },
    );
    return normalizeMany(data);
  },

  async getTopVoted(limit = 50, countryCode?: string): Promise<Station[]> {
    const endpoint = countryCode
      ? `/stations/bycountrycodeexact/${countryCode}`
      : '/stations/topvote';
    const {data} = await radioApi.get<RadioBrowserStation[]>(endpoint, {
      params: {
        limit,
        hidebroken: true,
        order: 'votes',
        reverse: true,
      },
    });
    return normalizeMany(data);
  },

  async getTrending(limit = 50, countryCode?: string): Promise<Station[]> {
    const endpoint = countryCode
      ? `/stations/bycountrycodeexact/${countryCode}`
      : '/stations/topclick';
    const {data} = await radioApi.get<RadioBrowserStation[]>(endpoint, {
      params: {
        limit,
        hidebroken: true,
        order: 'clicktrend',
        reverse: true,
      },
    });
    return normalizeMany(data);
  },

  async getStationsByTag(
    tag: string,
    params?: {limit?: number; offset?: number},
  ): Promise<Station[]> {
    const {data} = await radioApi.get<RadioBrowserStation[]>(
      `/stations/bytag/${encodeURIComponent(tag)}`,
      {
        params: {
          hidebroken: true,
          limit: params?.limit ?? 100,
          offset: params?.offset ?? 0,
          order: 'clickcount',
          reverse: true,
        },
      },
    );
    return normalizeMany(data);
  },

  async getCountries(): Promise<Country[]> {
    const {data} = await radioApi.get<
      Array<{name: string; iso_3166_1: string; stationcount: number}>
    >('/countries', {params: {order: 'stationcount', reverse: true}});
    return data
      .filter(c => c.stationcount > 0 && c.iso_3166_1)
      .map(c => ({
        name: c.name,
        code: c.iso_3166_1,
        stationCount: c.stationcount,
      }));
  },

  async getTags(limit = 100): Promise<Genre[]> {
    const {data} = await radioApi.get<
      Array<{name: string; stationcount: number}>
    >('/tags', {
      params: {order: 'stationcount', reverse: true, limit, hidebroken: true},
    });
    return data
      .filter(t => t.stationcount > 5 && t.name.trim().length > 0)
      .map(t => ({name: t.name, stationCount: t.stationcount}));
  },

  async registerClick(stationId: string): Promise<void> {
    try {
      await radioApi.get(`/url/${stationId}`);
    } catch {
      // Non-critical, silently fail
    }
  },
};
