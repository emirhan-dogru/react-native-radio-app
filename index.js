/**
 * @format
 */

import {AppRegistry} from 'react-native';
import TrackPlayer from 'react-native-track-player';
import App from './src/app/App';
import {name as appName} from './app.json';
import {PlaybackService} from './src/features/player/services/trackPlayerService';
import {notificationService} from './src/features/notifications/services/notificationService';

AppRegistry.registerComponent(appName, () => App);
TrackPlayer.registerPlaybackService(() => PlaybackService);
notificationService.setupBackgroundHandler();
