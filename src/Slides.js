import { Image, StyleSheet, Text, View } from 'react-native';
import Background from './Background';
import Sparkle from './Sparkle';
import TillyJar from './TillyJar';
import { photoUri } from './photos';
import { colors, fonts, sparkleColors } from './theme';

// The same 4:5 shape as an Instagram portrait post.
export const SLIDE = { width: 320, height: 400 };

const Photo = ({ win, style }) => <Image source={{ uri: photoUri(win.photo) }} style={[styles.photo, style]} />;

function Cover({ photos, label }) {
  return (
    <Background style={styles.slide}>
      <Sparkle color="#FFFFFF" size={46} style={{ position: 'absolute', left: 24, top: 34 }} />
      <Sparkle color="#FFFFFF" size={56} style={{ position: 'absolute', right: 20, top: 110 }} />
      {photos[0] && <Photo win={photos[0]} style={{ left: 80, top: 28, width: 160, height: 216, borderTopLeftRadius: 80, borderTopRightRadius: 80 }} />}
      {photos[1] && <Photo win={photos[1]} style={{ left: 28, top: 160, width: 96, height: 96, borderRadius: 48 }} />}
      {photos[2] && <Photo win={photos[2]} style={{ right: 30, top: 178, width: 90, height: 90, borderRadius: 45 }} />}
      <View style={photos[0] ? styles.coverWords : styles.middle}>
        <Text style={styles.coverTitle}>my week in{'\n'}little wins</Text>
        <Text style={styles.note}>{label}</Text>
      </View>
    </Background>
  );
}

// How many photos go in each row, for 1 photo up to 12.
const ROWS = [
  [1], [1, 1], [1, 2], [2, 2], [2, 3], [2, 2, 2],
  [2, 3, 2], [3, 2, 3], [3, 3, 3], [3, 4, 3], [4, 3, 4], [4, 4, 4],
];

// One collage with every photo in it. The photos stretch to fill the slide.
function Collage({ photos }) {
  let used = 0;
  const rows = ROWS[photos.length - 1].map((size) => photos.slice(used, (used += size)));
  return (
    <View style={[styles.slide, { backgroundColor: '#FFFAFD', padding: 16 }]}>
      <Text style={styles.heading}>little joys</Text>
      <View style={{ flex: 1, marginTop: 8, gap: 6 }}>
        {rows.map((row, i) => (
          <View key={i} style={{ flex: 1, flexDirection: 'row', gap: 6 }}>
            {row.map((win) => (
              <View key={win.id} style={styles.tile}>
                <Image source={{ uri: photoUri(win.photo) }} style={StyleSheet.absoluteFill} resizeMode="cover" />
                <Text style={styles.caption} numberOfLines={1}>{win.text}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

function BigWin({ win }) {
  return (
    <View style={[styles.slide, { backgroundColor: '#E7DEFC' }]}>
      {win.photo && <Photo win={win} style={{ left: 40, top: 28, width: 240, height: 240, borderTopLeftRadius: 120, borderTopRightRadius: 120 }} />}
      <View style={win.photo ? styles.coverWords : styles.middle}>
        <Text style={styles.note}>Big win of the week</Text>
        <Text style={styles.winTitle} numberOfLines={3}>{win.text}</Text>
      </View>
    </View>
  );
}

function QuietWins({ wins }) {
  return (
    <View style={[styles.slide, { backgroundColor: '#FDE3ED', padding: 28 }]}>
      <Text style={[styles.heading, { textAlign: 'left', marginBottom: 10 }]}>and the quiet ones</Text>
      {wins.map((win, i) => (
        <View key={win.id} style={styles.quietRow}>
          <Sparkle color={sparkleColors[i % 5]} size={18} />
          <Text style={styles.quietText} numberOfLines={1}>{win.text}</Text>
        </View>
      ))}
    </View>
  );
}

function TillySlide({ count, name }) {
  return (
    <Background style={[styles.slide, { alignItems: 'center' }]}>
      <TillyJar count={count} happy size={224} />
      <Text style={[styles.winTitle, { marginTop: -2 }]}>
        {count === 1 ? '1 little win' : `${count} little wins`},{'\n'}one happy {name}
      </Text>
      <Text style={[styles.note, { fontSize: 13 }]}>Grown in Dewmi</Text>
    </Background>
  );
}

// Split a long list into even pages. 7 quiet wins become 4 and 3, not 6 and 1.
function pages(list, most) {
  const total = Math.ceil(list.length / most);
  return Array.from({ length: total }, (_, i) =>
    list.slice(Math.round((i * list.length) / total), Math.round(((i + 1) * list.length) / total))
  );
}

// Look at the week and make as many slides as it needs, so nothing gets left out.
export function makeSlides(wins, name, label) {
  const photos = wins.filter((win) => win.photo);
  const quiet = wins.filter((win) => !win.photo && !win.big);
  const slides = [{ id: 'cover', view: <Cover photos={photos.slice(0, 3)} label={label} /> }];
  if (photos.length >= 2) {
    pages(photos, 12).forEach((page, i) => slides.push({ id: `photos${i}`, view: <Collage photos={page} /> }));
  }
  wins.filter((win) => win.big).forEach((win) => slides.push({ id: `big${win.id}`, view: <BigWin win={win} /> }));
  pages(quiet, 6).forEach((page, i) => slides.push({ id: `quiet${i}`, view: <QuietWins wins={page} /> }));
  slides.push({ id: 'tilly', view: <TillySlide count={wins.length} name={name} /> });
  return slides;
}

const styles = StyleSheet.create({
  slide: { ...SLIDE, overflow: 'hidden' },
  photo: { position: 'absolute', borderWidth: 4, borderColor: '#FFFFFF', borderRadius: 20 },
  coverWords: { position: 'absolute', left: 20, right: 20, bottom: 20, alignItems: 'center' },
  middle: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  coverTitle: { textAlign: 'center', fontFamily: fonts.title, fontSize: 39, lineHeight: 42, color: colors.ink },
  heading: { textAlign: 'center', fontFamily: fonts.title, fontSize: 33, lineHeight: 40, color: colors.ink },
  winTitle: { textAlign: 'center', fontFamily: fonts.title, fontSize: 32, lineHeight: 35, color: colors.ink },
  note: { marginTop: 4, textAlign: 'center', fontFamily: fonts.body, fontSize: 14, color: colors.ink },
  tile: { flex: 1, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end', alignItems: 'flex-start', backgroundColor: colors.lilac },
  caption: { maxWidth: '90%', margin: 5, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.88)', fontFamily: fonts.medium, fontSize: 10.5, color: colors.ink },
  quietRow: { height: 46, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderTopColor: '#EFBFD2' },
  quietText: { flex: 1, fontFamily: fonts.body, fontSize: 17, color: colors.ink },
});