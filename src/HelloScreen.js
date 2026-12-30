import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Button from './Button';
import TillyJar from './TillyJar';
import { photoUri } from './photos';
import { playSound } from './sounds';
import { colors, fonts } from './theme';
import { dayKey, winsInWeek } from './wins';

const WORDS = [
  'Small steps still count.',
  'You are allowed to go slowly.',
  'Today only needs a little of you.',
  'You have done hard things before.',
  'Rest is part of growing.',
  'Good things are taking root.',
  'You can begin again at any hour.',
  'Be proud of how far you have come.',
  'Believe in your ability to make it happen.',
  'Love yourself a little extra today.',
  'Be kind and kindness will come to you.',
  'Breathe. Remember to rest and be gentle with yourself.'
];

// The same number all day, and a new one tomorrow.
const dayNumber = () => Math.floor(new Date().setHours(12, 0, 0, 0) / 86400000);

export default function HelloScreen({ wins, onStart }) {
  const [turn, setTurn] = useState(dayNumber());
  const older = wins.filter((win) => dayKey(win.date) !== dayKey(new Date()));
  const memory = older.length > 0 ? older[turn % older.length] : null;

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.logo}>dewmi</Text>
      <Text style={styles.small}>Your little reminder for today</Text>
      <Text style={styles.words}>{WORDS[turn % WORDS.length]}</Text>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <TillyJar count={winsInWeek(wins, new Date()).length} happy size={230} />
      </View>
      {memory && (
        <View style={styles.memory}>
          {memory.photo && <Image source={{ uri: photoUri(memory.photo) }} style={styles.photo} />}
          <View style={{ flex: 1 }}>
            <Text style={styles.when}>
              {new Date(memory.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </Text>
            <Text style={styles.what}>{memory.text}</Text>
          </View>
        </View>
      )}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
      <Button light label="Another" onPress={() => { playSound('tap'); setTurn(turn + 1); }} style={{ flex: 1 }} />
      <Button label="Start my day" onPress={() => { playSound('hello'); onStart(); }} style={{ flex: 2 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: { textAlign: 'center', fontFamily: fonts.title, fontSize: 34, lineHeight: 40, color: colors.ink },
  small: { marginTop: 10, textAlign: 'center', fontFamily: fonts.body, fontSize: 16, color: colors.ink },
  words: { marginTop: 18, minHeight: 104, textAlign: 'center', fontFamily: fonts.title, fontSize: 46, lineHeight: 52, color: colors.ink },
  memory: { padding: 14, borderRadius: 26, backgroundColor: colors.card, flexDirection: 'row', alignItems: 'center', gap: 14 },
  photo: { width: 58, height: 58, borderRadius: 29 },
  when: { fontFamily: fonts.body, fontSize: 14, color: colors.soft },
  what: { fontFamily: fonts.body, fontSize: 17, lineHeight: 23, color: colors.ink },
});
