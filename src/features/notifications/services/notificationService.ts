import notifee, {
  AndroidImportance,
  AndroidVisibility,
  EventType,
} from '@notifee/react-native';

const CHANNEL_ID = 'radio-app-default';

class NotificationService {
  private channelCreated = false;

  async createChannel(): Promise<void> {
    if (this.channelCreated) return;
    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'Radio App Notifications',
      importance: AndroidImportance.DEFAULT,
      visibility: AndroidVisibility.PUBLIC,
    });
    this.channelCreated = true;
  }

  async requestPermission(): Promise<boolean> {
    try {
      const settings = await notifee.requestPermission();
      return settings.authorizationStatus >= 1;
    } catch {
      return false;
    }
  }

  async showNowPlaying(stationName: string): Promise<void> {
    try {
      await this.createChannel();
      await notifee.displayNotification({
        title: stationName,
        body: 'Now playing',
        android: {
          channelId: CHANNEL_ID,
          ongoing: false,
          pressAction: {id: 'default'},
          smallIcon: 'ic_notification',
        },
      });
    } catch (error) {
      if (__DEV__) console.error('showNowPlaying error:', error);
    }
  }

  async cancelAll(): Promise<void> {
    try {
      await notifee.cancelAllNotifications();
    } catch (error) {
      if (__DEV__) console.error('cancelAll error:', error);
    }
  }

  setupForegroundHandler(): () => void {
    return notifee.onForegroundEvent(({type}) => {
      if (type === EventType.PRESS) {
        // Navigation handled by the app's deep link setup
      }
    });
  }

  setupBackgroundHandler(): void {
    notifee.onBackgroundEvent(async ({type}) => {
      if (type === EventType.PRESS) {
        // Handled when app opens
      }
    });
  }
}

export const notificationService = new NotificationService();
