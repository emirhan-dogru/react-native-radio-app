import axios, {AxiosError, InternalAxiosRequestConfig} from 'axios';

const RADIO_BROWSER_SERVERS = [
  'https://de1.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
];

let currentServerIndex = 0;

function getBaseUrl(): string {
  return RADIO_BROWSER_SERVERS[currentServerIndex % RADIO_BROWSER_SERVERS.length]!;
}

function rotateServer(): void {
  currentServerIndex = (currentServerIndex + 1) % RADIO_BROWSER_SERVERS.length;
}

export const radioApi = axios.create({
  baseURL: getBaseUrl() + '/json',
  timeout: 15000,
  headers: {
    'User-Agent': 'RadioAppV4/1.0',
    'Content-Type': 'application/json',
  },
});

radioApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  config.baseURL = getBaseUrl() + '/json';
  return config;
});

radioApi.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = error.config;
    if (!config) {
      return Promise.reject(error);
    }

    const retryCount = (config as any).__retryCount ?? 0;
    if (retryCount >= 2) {
      return Promise.reject(error);
    }

    (config as any).__retryCount = retryCount + 1;
    rotateServer();
    config.baseURL = getBaseUrl() + '/json';

    return radioApi(config);
  },
);
