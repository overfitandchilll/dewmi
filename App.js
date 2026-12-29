import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold } from '@expo-google-fonts/figtree';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Background from './src/Background';
import Button from './src/Button';
import TillyJar from './src/TillyJar';
import { colors, fonts } from './src/theme';
import { load, makeWin, save, winsInWeek } from './src/wins';

export default function App() {
  const [fontsReady] = useFonts({ InstrumentSerif_400Regular_Italic, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold });
  const [wins, setWins] = useState(null); // null means "still loading"

  useEffect(() => {
    load('wins', []).then(setWins);
  }, []);

  async function addWin(text, photo, big) {
    const next = [makeWin(text, photo, big), ...wins];
    await save('wins', next);
    setWins(next);
  }

  if (!fontsReady || wins === null) return null;

  return (
    <SafeAreaProvider>
      <Background style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
          <TillyJar count={winsInWeek(wins, new Date()).length} drops={wins.length} happy />
          <Text style={{ fontFamily: fonts.body, fontSize: 17, color: colors.soft }}>
            {winsInWeek(wins, new Date()).length} little wins this week
          </Text>
          <Button label="Add a test win" onPress={() => addWin('A test win')} style={{ marginTop: 24, width: 240 }} />
        </SafeAreaView>
      </Background>
    </SafeAreaProvider>
  );
}
