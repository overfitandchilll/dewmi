import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold } from '@expo-google-fonts/figtree';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Background from './src/Background';
import HelloScreen from './src/HelloScreen';
import JarScreen from './src/JarScreen';
import { deletePhoto } from './src/photos';
import { dayKey, load, makeWin, save } from './src/wins';

export default function App() {
  const [fontsReady] = useFonts({ InstrumentSerif_400Regular_Italic, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold });
  const [wins, setWins] = useState(null); // null means "still loading"
  const [name, setName] = useState('Tilly');
  const [hello, setHello] = useState(false);

  useEffect(() => {
    load('name', 'Tilly').then(setName);
    load('lastHello', '').then((day) => setHello(day !== dayKey(new Date())));
    load('wins', []).then(setWins);
  }, []);

  async function addWin(text, photo, big) {
    const next = [makeWin(text, photo, big), ...wins];
    await save('wins', next);
    setWins(next);
  }

  async function deleteWin(win) {
    const next = wins.filter((w) => w.id !== win.id);
    await save('wins', next);
    setWins(next);
    if (win.photo) deletePhoto(win.photo);
  }

  async function rename(newName) {
    await save('name', newName);
    setName(newName);
  }

  async function startDay() {
    setHello(false);
    await save('lastHello', dayKey(new Date()));
  }

  if (!fontsReady || wins === null) return null;

  return (
    <SafeAreaProvider>
      <Background style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1, paddingHorizontal: 24, paddingTop: 8 }}>
          {hello ? (
            <HelloScreen wins={wins} onStart={startDay} />
          ) : (
            <JarScreen wins={wins} name={name} onAdd={addWin} onDelete={deleteWin} onRename={rename} />
          )}
        </SafeAreaView>
      </Background>
    </SafeAreaProvider>
  );
}
