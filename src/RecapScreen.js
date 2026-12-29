import { useRef, useState } from 'react';
import { Alert, PixelRatio, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as MediaLibrary from 'expo-media-library/legacy';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import Button from './Button';
import { makeSlides, SLIDE } from './Slides';
import { colors, fonts } from './theme';
import { weekLabel, winsInWeek } from './wins';

const GAP = 12;

// iPhones count in points, not pixels, so this keeps every slide at 1080 by 1350 pixels.
const SCALE = Platform.OS === 'ios' ? PixelRatio.get() : 1;

export default function RecapScreen({ wins, name }) {
  const [weeksAgo, setWeeksAgo] = useState(0);
  const [current, setCurrent] = useState(0);
  const [skipped, setSkipped] = useState([]);
  const [busy, setBusy] = useState(false);
  const pictures = useRef({});

  const day = new Date();
  day.setDate(day.getDate() - weeksAgo * 7);
  const week = winsInWeek(wins, day);
  const slides = week.length > 0 ? makeSlides(week, name, weekLabel(day)) : [];
  const slide = slides[Math.min(current, slides.length - 1)];

  // Take a sharp picture of one slide, sized for Instagram.
  const picture = (id) =>
    captureRef(pictures.current[id], { format: 'png', width: 1080 / SCALE, height: 1350 / SCALE, result: 'tmpfile' });

  async function run(job) {
    setBusy(true);
    try {
      await job();
    } catch (error) {
      Alert.alert('That did not work', String(error.message));
    }
    setBusy(false);
  }

  const shareSlide = () => run(async () => Sharing.shareAsync(await picture(slide.id), { mimeType: 'image/png' }));

  const saveAll = () =>
    run(async () => {
      const permission = await MediaLibrary.requestPermissionsAsync(true);
      if (!permission.granted) {
        Alert.alert('Dewmi needs your okay', 'Open Settings, find the app, and let it add photos.');
        return;
      }
      const keep = slides.filter((s) => !skipped.includes(s.id));
      for (const s of keep) await MediaLibrary.saveToLibraryAsync(await picture(s.id));
      Alert.alert('Saved!', `${keep.length} slides are in your photos, ready to post.`);
    });

  function changeWeek(ago) {
    setWeeksAgo(ago);
    setCurrent(0);
    setSkipped([]);
  }

  const toggle = (id) => setSkipped(skipped.includes(id) ? skipped.filter((x) => x !== id) : [...skipped, id]);

  return (
    <ScrollView style={{ flex: 1, marginHorizontal: -24 }} contentContainerStyle={{ paddingHorizontal: 24 }} showsVerticalScrollIndicator={false}>
      <Text style={styles.small}>{weekLabel(day)}</Text>
      <Text style={styles.title}>{week.length > 0 ? 'your week is ready' : 'nothing here yet'}</Text>
      <View style={styles.switch}>
        {['This week', 'Last week'].map((label, i) => (
          <Pressable key={label} onPress={() => changeWeek(i)} accessibilityRole="button" accessibilityState={{ selected: weeksAgo === i }} style={[styles.half, weeksAgo === i && { backgroundColor: colors.lilac }]}>
            <Text style={styles.halfText}>{label}</Text>
          </Pressable>
        ))}
      </View>
      {week.length > 0 ? (
        <>
          <ScrollView
            key={weeksAgo}
            horizontal
            showsHorizontalScrollIndicator={false}
            removeClippedSubviews={false}
            snapToInterval={SLIDE.width + GAP}
            decelerationRate="fast"
            style={{ flexGrow: 0, marginHorizontal: -24, marginTop: 14 }}
            contentContainerStyle={{ paddingHorizontal: 24, gap: GAP }}
            onScroll={(e) => setCurrent(Math.max(0, Math.round(e.nativeEvent.contentOffset.x / (SLIDE.width + GAP))))}
            scrollEventThrottle={32}
          >
            {slides.map((s) => (
              <View key={s.id} style={{ borderRadius: 24, overflow: 'hidden', opacity: skipped.includes(s.id) ? 0.35 : 1 }}>
                <View ref={(view) => { pictures.current[s.id] = view; }} collapsable={false}>{s.view}</View>
              </View>
            ))}
          </ScrollView>
          <Pressable onPress={() => toggle(slide.id)} hitSlop={8} accessibilityRole="button" style={{ padding: 10 }}>
            <Text style={styles.link}>{skipped.includes(slide.id) ? 'Put this slide back' : 'Leave this slide out'}</Text>
          </Pressable>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Button light label="Save all" onPress={saveAll} disabled={busy || skipped.length === slides.length} style={{ flex: 1 }} />
            <Button label="Share this slide" onPress={shareSlide} disabled={busy} style={{ flex: 1.4 }} />
          </View>
        </>
      ) : (
        <Text style={styles.empty}>Drop a win in your jar and your recap will build itself here.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  small: { textAlign: 'center', fontFamily: fonts.body, fontSize: 15, color: colors.soft },
  title: { textAlign: 'center', fontFamily: fonts.title, fontSize: 38, lineHeight: 44, color: colors.ink },
  switch: { marginTop: 10, padding: 4, flexDirection: 'row', gap: 4, borderRadius: 26, backgroundColor: colors.card },
  half: { flex: 1, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  halfText: { fontFamily: fonts.medium, fontSize: 16, color: colors.ink },
  link: { textAlign: 'center', fontFamily: fonts.medium, fontSize: 15, color: colors.ink, textDecorationLine: 'underline' },
  empty: { marginTop: 30, textAlign: 'center', fontFamily: fonts.body, fontSize: 17, lineHeight: 25, color: colors.ink },
});
