import { registerRootComponent } from 'expo';
import TrackPlayer from 'react-native-track-player';
import App from './src/app/_layout';

registerRootComponent(App);

TrackPlayer.registerPlaybackService(() => require('./service'));


/////TESTANDO REACT NATIVE TRACK PLAYER, MAS DEU FALHA NO GRADLE COM A NOVA ARQUITETURA REAT NATIVE DESATIVADA