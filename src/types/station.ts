export interface RadioBrowserStation {
  changeuuid: string;
  stationuuid: string;
  serveruuid: string;
  name: string;
  url: string;
  url_resolved: string;
  homepage: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  iso_3166_2: string | null;
  state: string;
  language: string;
  languagecodes: string;
  votes: number;
  lastchangetime_iso8601: string;
  codec: string;
  bitrate: number;
  hls: number;
  lastcheckok: number;
  clickcount: number;
  clicktrend: number;
  ssl_error: number;
  geo_lat: number | null;
  geo_long: number | null;
  has_extended_info: boolean;
}

export interface Station {
  id: string;
  name: string;
  streamUrl: string;
  imageUrl: string;
  country: string;
  countryCode: string;
  language: string;
  tags: string[];
  codec: string;
  bitrate: number;
  votes: number;
  clickCount: number;
  clickTrend: number;
  isOnline: boolean;
  homepage: string;
}

export interface Country {
  name: string;
  code: string;
  stationCount: number;
}

export interface Genre {
  name: string;
  stationCount: number;
}
