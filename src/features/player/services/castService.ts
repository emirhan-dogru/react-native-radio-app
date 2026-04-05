import CastContext, {
  useCastState,
  useRemoteMediaClient,
  CastState,
  MediaStreamType,
} from 'react-native-google-cast';
import type {Station} from '@apptypes/station';

export {useCastState, useRemoteMediaClient, CastState};

export const CastService = {
  showCastDialog: () => CastContext.showCastDialog(),

  loadStation: async (
    client: ReturnType<typeof useRemoteMediaClient>,
    station: Station,
  ) => {
    if (!client) return;
    await client.loadMedia({
      autoplay: true,
      mediaInfo: {
        contentUrl: station.streamUrl,
        contentType: 'audio/mpeg',
        streamType: MediaStreamType.LIVE,
        metadata: {
          type: 'musicTrack',
          title: station.name,
          artist:
            (station.tags ?? []).slice(0, 2).join(', ') || station.country,
          images: station.imageUrl ? [{url: station.imageUrl}] : [],
        },
      },
    });
  },

  stopCasting: async () => {
    const sessionManager = CastContext.getSessionManager();
    await sessionManager.endCurrentSession(true);
  },
};
