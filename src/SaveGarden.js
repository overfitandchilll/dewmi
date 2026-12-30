import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { pickGarden, shareGarden } from './backup';
import { colors, fonts } from './theme';

// The two links under the garden: save everything to a file, or bring it back.
export default function SaveGarden({ wins, name, onBringBack }) {
  const [busy, setBusy] = useState('');

  async function run(what, job) {
    setBusy(what);
    try {
      await job();
    } catch (error) {
      Alert.alert('That did not work', String(error.message));
    }
    setBusy('');
  }

  const askSave = () =>
    Alert.alert(
      'Save my garden',
      'This puts all your wins and photos into one file. Choose Save to Files, then iCloud Drive, so it is safe if you lose this phone.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Make my file', onPress: () => run('save', () => shareGarden(wins, name)) },
      ]
    );

  const bringBack = () =>
    run('back', async () => {
      const garden = await pickGarden();
      if (!garden) return;
      const count = await onBringBack(garden);
      Alert.alert(
        count > 0 ? 'Welcome back!' : 'All safe',
        count > 0 ? `${count} little ${count === 1 ? 'win is' : 'wins are'} back in your garden.` : 'Everything in that file is already here.'
      );
    });

  return (
    <View style={styles.row}>
      {wins.length > 0 && (
        <Pressable onPress={askSave} disabled={busy !== ''} hitSlop={8} accessibilityRole="button">
          <Text style={styles.link}>{busy === 'save' ? 'Packing it up...' : 'Save my garden'}</Text>
        </Pressable>
      )}
      <Pressable onPress={bringBack} disabled={busy !== ''} hitSlop={8} accessibilityRole="button">
        <Text style={styles.link}>{busy === 'back' ? 'Replanting...' : 'Bring back a garden'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { paddingTop: 12, flexDirection: 'row', justifyContent: 'center', gap: 24 },
  link: { fontFamily: fonts.medium, fontSize: 15, color: colors.ink, textDecorationLine: 'underline' },
});