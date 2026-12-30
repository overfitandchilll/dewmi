import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MiniTilly from './MiniTilly';
import SaveGarden from './SaveGarden';
import { colors, fonts } from './theme';
import { allWeeks, weekLabel } from './wins';

const little = (count) => `${count} little ${count === 1 ? 'win' : 'wins'}`;

export default function GardenScreen({ wins, name, onBringBack }) {
  const weeks = allWeeks(wins);
  const [tapped, setTapped] = useState(null); // nothing tapped yet means the newest week
  const picked = tapped ?? weeks.length - 1;
  const week = weeks[picked];

  async function bringBack(garden) {
    const count = await onBringBack(garden);
    setTapped(null);
    return count;
  }

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.small}>One {name} for every week</Text>
      <Text style={styles.title}>my little garden</Text>
      <ScrollView style={styles.card} contentContainerStyle={styles.grid}>
        {weeks.length === 0 && <Text style={styles.empty}>Your first {name} will grow here after your first win.</Text>}
        {weeks.map((w, i) => (
          <Pressable
            key={i}
            onPress={() => setTapped(i)}
            accessibilityRole="button"
            accessibilityState={{ selected: i === picked }}
            accessibilityLabel={`${weekLabel(w.start)}, ${little(w.wins.length)}`}
            style={[styles.cell, i === picked && { backgroundColor: colors.lilac }]}
          >
            <MiniTilly count={w.wins.length} index={i} />
          </Pressable>
        ))}
      </ScrollView>
      {week && (
        <View style={styles.details}>
          <Text style={styles.when}>{weekLabel(week.start)}, {little(week.wins.length)}</Text>
          <ScrollView>
            {week.wins.length === 0 && <Text style={styles.what}>A quiet week. Those count too.</Text>}
            {week.wins.map((win) => (
              <Text key={win.id} style={styles.what}>{win.text}</Text>
            ))}
          </ScrollView>
        </View>
      )}
      <SaveGarden wins={wins} name={name} onBringBack={bringBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  small: { textAlign: 'center', fontFamily: fonts.body, fontSize: 15, color: colors.soft },
  title: { textAlign: 'center', fontFamily: fonts.title, fontSize: 40, lineHeight: 46, color: colors.ink },
  card: { flex: 1, marginTop: 14, borderRadius: 28, backgroundColor: colors.card },
  grid: { padding: 10, flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '16.66%', height: 62, borderRadius: 18, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 5 },
  empty: { padding: 10, fontFamily: fonts.body, fontSize: 17, lineHeight: 24, color: colors.ink },
  details: { height: 170, marginTop: 12, padding: 18, borderRadius: 24, backgroundColor: colors.card },
  when: { marginBottom: 6, fontFamily: fonts.bold, fontSize: 15, color: colors.soft },
  what: { fontFamily: fonts.body, fontSize: 17, lineHeight: 27, color: colors.ink },
});