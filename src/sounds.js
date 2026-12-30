import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

// Stay quiet when the phone is on silent, and never stop the music someone is playing.
setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(() => {});

const players = {
  open: createAudioPlayer(require('../assets/sounds/open.wav')),
  drop1: createAudioPlayer(require('../assets/sounds/drop1.wav')),
  drop2: createAudioPlayer(require('../assets/sounds/drop2.wav')),
  drop3: createAudioPlayer(require('../assets/sounds/drop3.wav')),
  drop4: createAudioPlayer(require('../assets/sounds/drop4.wav')),
  drop5: createAudioPlayer(require('../assets/sounds/drop5.wav')),
  big: createAudioPlayer(require('../assets/sounds/big.wav')),
  hello: createAudioPlayer(require('../assets/sounds/hello.wav')),
  tap: createAudioPlayer(require('../assets/sounds/tap.wav')),
};

// Go back to the start, then play. If a sound fails, the app carries on without it.
export async function playSound(name) {
  try {
    await players[name].seekTo(0);
    players[name].play();
  } catch (error) {
    console.log('No sound this time', error);
  }
}
