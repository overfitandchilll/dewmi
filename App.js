import { useFonts } from 'expo-font';
import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold } from '@expo-google-fonts/figtree';
import { InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Background from './src/Background';
import { colors, fonts } from './src/theme';

export default function App() {
  const [fontsReady] = useFonts({ InstrumentSerif_400Regular_Italic, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold });
  if (!fontsReady) return null;

  return (
    <SafeAreaProvider>
      <Background style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.title, fontSize: 60, color: colors.ink }}>dewmi</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 17, color: colors.soft }}>Small steps still count.</Text>
        </SafeAreaView>
      </Background>
    </SafeAreaProvider>
  );
}
