import { registerRootComponent } from 'expo';
import TrackPlayer from 'react-native-track-player';
import App from './src/app/_layout';

registerRootComponent(App);
TrackPlayer.registerPlaybackService(() => require('./service'));
