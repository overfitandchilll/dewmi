import { useEffect, useRef, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import AddWin from './AddWin';
import Button from './Button';
import Sparkle from './Sparkle';
import TillyJar from './TillyJar';
import { photoUri } from './photos';
import { playSound } from './sounds';
import { colors, fonts, sparkleColors } from './theme';
import { weekLabel, winsInWeek } from './wins';

export default function JarScreen({ wins, name, onAdd, onDelete, onRename }) {
  const [adding, setAdding] = useState(false);
  const [drops, setDrops] = useState(0);
  const [happy, setHappy] = useState(false);
  const timers = useRef([]);
  const thisWeek = winsInWeek(wins, new Date());

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  async function add(text, photo, big) {
    await onAdd(text, photo, big);
    setAdding(false);
    timers.current.forEach(clearTimeout);
    // Wait for the sheet to close, let the sparkle fall, then smile for a few seconds.
    timers.current = [
      setTimeout(() => setDrops((n) => n + 1), 400),
      setTimeout(() => {
        setHappy(true);
        playSound(big ? 'big' : `drop${(thisWeek.length % 5) + 1}`);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 1250),
      setTimeout(() => setHappy(false), 5000),
    ];
  }

  function askToDelete(win) {
    Alert.alert('Take this win out?', win.text, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Take it out', style: 'destructive', onPress: () => onDelete(win) },
    ]);
  }

  function askForName() {
    Alert.prompt('Name your little drop', '', (text) => text.trim() && onRename(text.trim().slice(0, 14)), 'plain-text', name);
  }

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.small}>{weekLabel(new Date())}</Text>
      <Text style={styles.title}>{thisWeek.length === 1 ? '1 little win' : `${thisWeek.length} little wins`}</Text>
      <View style={{ alignItems: 'center' }}>
        <TillyJar count={thisWeek.length} happy={happy} drops={drops} size={250} />
        <Pressable onPress={askForName} hitSlop={10} accessibilityRole="button" accessibilityLabel={`${name}. Tap to rename`}>
          <Text style={styles.name}>{name}</Text>
        </Pressable>
      </View>
      <ScrollView style={styles.card} contentContainerStyle={{ paddingHorizontal: 16 }}>
        {thisWeek.length === 0 && <Text style={styles.empty}>Your jar is ready. Anything counts, even getting out of bed.</Text>}
        {thisWeek.map((win, i) => (
          <Pressable key={win.id} style={styles.win} onLongPress={() => askToDelete(win)} accessibilityHint="Press and hold to take it out">
            <Sparkle color={sparkleColors[(thisWeek.length - 1 - i) % 5]} />
            <Text style={styles.winText}>{win.text}</Text>
            {win.big && <Text style={styles.big}>big win</Text>}
            {win.photo && <Image source={{ uri: photoUri(win.photo) }} style={styles.photo} />}
          </Pressable>
        ))}
      </ScrollView>
      <Button label="Drop in a little win" onPress={() => setAdding(true)} style={{ marginTop: 14 }} />
      <AddWin visible={adding} onClose={() => setAdding(false)} onAdd={add} />
    </View>
  );
}

const styles = StyleSheet.create({
  small: { textAlign: 'center', fontFamily: fonts.body, fontSize: 15, color: colors.soft },
  title: { textAlign: 'center', fontFamily: fonts.title, fontSize: 40, lineHeight: 46, color: colors.ink },
  name: { marginTop: -8, fontFamily: fonts.title, fontSize: 24, lineHeight: 30, color: colors.ink },
  card: { flex: 1, marginTop: 10, borderRadius: 26, backgroundColor: colors.card },
  empty: { paddingVertical: 20, fontFamily: fonts.body, fontSize: 17, lineHeight: 24, color: colors.ink },
  win: { minHeight: 54, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
  winText: { flex: 1, fontFamily: fonts.body, fontSize: 17, color: colors.ink },
  big: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, overflow: 'hidden', backgroundColor: colors.butter, fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  photo: { width: 40, height: 40, borderRadius: 20 },
});
