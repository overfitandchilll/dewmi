import { useEffect, useState } from 'react';
import { useFonts } from 'expo-font';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold } from '@expo-google-fonts/figtree';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Background from './src/Background';
import GardenScreen from './src/GardenScreen';
import HelloScreen from './src/HelloScreen';
import JarScreen from './src/JarScreen';
import RecapScreen from './src/RecapScreen';
import TabBar from './src/TabBar';
import { deletePhoto } from './src/photos';
import { dayKey, load, makeWin, save } from './src/wins';
import { playSound } from './src/sounds';

const TABS = [
  { id: 'jar', label: 'My jar' },
  { id: 'garden', label: 'Garden' },
  { id: 'recap', label: 'Recap' },
];

export default function App() {
  const [fontsReady] = useFonts({ InstrumentSerif_400Regular_Italic, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold });
  const [wins, setWins] = useState(null); // null means "still loading"
  const [name, setName] = useState('Tilly');
  const [hello, setHello] = useState(false);
  const [tab, setTab] = useState('jar');

  useEffect(() => {
    setTimeout(() => playSound('open'), 500);
    load('name', 'Tilly').then(setName);
    setHello(true); // load('lastHello', '').then((day) => setHello(day !== dayKey(new Date()))); (show affirmations once a day)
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
  // Add the wins from a garden file, skipping any that are already here.
  async function bringBack(garden) {
    const back = garden.wins.filter((win) => !wins.some((w) => w.id === win.id));
    const next = [...wins, ...back].sort((a, b) => new Date(b.date) - new Date(a.date));
    await save('wins', next);
    if (wins.length === 0) await rename(garden.name);
    setWins(next);
    return back.length;
  }

  async function startDay() {
    setHello(false);
    await save('lastHello', dayKey(new Date()));
  }

  if (!fontsReady || wins === null) return null;

  return (
    <SafeAreaProvider>
     <Background twinkle style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1, paddingHorizontal: 24, paddingTop: 8 }}>
          {hello ? (
            <HelloScreen wins={wins} onStart={startDay} />
          ) : (
            <>
              {tab === 'jar' && <JarScreen wins={wins} name={name} onAdd={addWin} onDelete={deleteWin} onRename={rename} />}
              {tab === 'garden' && <GardenScreen wins={wins} name={name} onBringBack={bringBack} />}
              {tab === 'recap' && <RecapScreen wins={wins} name={name} />}
              <TabBar tabs={TABS} current={tab} onChange={setTab} />
            </>
          )}
        </SafeAreaView>
      </Background>
    </SafeAreaProvider>
  );
}
