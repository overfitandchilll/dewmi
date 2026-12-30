import { Image, StyleSheet, Text, View } from 'react-native';
import Background from './Background';
import { FlowerFace, FlowerStem, ShapedPhoto, Sprinkles } from './PhotoShapes';
import Sparkle from './Sparkle';
import TillyJar from './TillyJar';
import { photoUri } from './photos';
import { colors, fonts, sparkleColors } from './theme';

// The same 4:5 shape as an Instagram portrait post.
export const SLIDE = { width: 320, height: 400 };

// A round photo with a white edge. x and y are its top left corner.
const Round = ({ win, x, y, size }) => (
  <Image source={{ uri: photoUri(win.photo) }} style={[styles.round, { left: x, top: y, width: size, height: size, borderRadius: size / 2 }]} />
);

// The cover: one big circle with up to 4 little ones around it.
const COVER_SPOTS = [[74, 42, 172], [16, 168, 98], [208, 172, 94], [18, 44, 72], [234, 56, 68]];

function Cover({ photos, label }) {
  return (
    <Background style={styles.slide}>
      <Sprinkles />
      {photos.map((win, i) => <Round key={win.id} win={win} x={COVER_SPOTS[i][0]} y={COVER_SPOTS[i][1]} size={COVER_SPOTS[i][2]} />)}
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
    <Background style={[styles.slide, { padding: 18 }]}>
      <Sprinkles />
      <Text style={styles.heading}>little joys</Text>
      <View style={{ flex: 1, marginTop: 8, marginBottom: 6, gap: 6 }}>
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
    </Background>
  );
}

// 3 to 5 round photos become the petals of a smiling flower.
const PETALS = { 3: [84, 128], 4: [84, 116], 5: [88, 104] }; // how far out, how big

function Bloom({ photos }) {
  const [reach, size] = PETALS[photos.length];
  const y = 212;
  return (
    <View style={[styles.slide, { backgroundColor: '#D9F2E6' }]}>
      <Sprinkles />
      <FlowerStem y={y} />
      <Text style={[styles.heading, styles.top]}>my week in bloom</Text>
      {photos.map((win, i) => {
        const angle = (i / photos.length) * Math.PI * 2 - Math.PI / 2;
        return <Round key={win.id} win={win} size={size} x={160 + reach * Math.cos(angle) - size / 2} y={y + reach * Math.sin(angle) - size / 2} />;
      })}
      <FlowerFace y={y} r={Math.max(27, reach - size / 2 + 6)} />
    </View>
  );
}

// 2 to 5 photos cut into hearts, flowers, stars and drops: [x, y, size].
const SHAPE_SPOTS = {
  2: [[12, 66, 156], [152, 226, 156]],
  3: [[8, 64, 150], [162, 72, 150], [84, 230, 156]],
  4: [[10, 62, 148], [162, 70, 148], [10, 222, 148], [162, 230, 148]],
  5: [[16, 62, 142], [162, 62, 142], [6, 212, 100], [110, 262, 104], [214, 212, 100]],
};
const SHAPE_ORDER = ['heart', 'flower', 'star', 'drop', 'heart'];

function Shapes({ photos }) {
  const background = '#FFD3E4';
  return (
    <View style={[styles.slide, { backgroundColor: background }]}>
      <Text style={[styles.heading, styles.top]}>sweet little things</Text>
      {photos.map((win, i) => {
        const [left, top, size] = SHAPE_SPOTS[photos.length][i];
        return <ShapedPhoto key={win.id} win={win} shape={SHAPE_ORDER[i]} size={size} background={background} style={{ position: 'absolute', left, top }} />;
      })}
      <Sprinkles />
    </View>
  );
}

// 3 or 4 instant photos, a little crooked: [x, y, tilt].
const SNAP_SPOTS = {
  3: [[18, 66, -6], [170, 82, 6], [96, 230, -3]],
  4: [[20, 64, -6], [168, 72, 5], [24, 226, 4], [168, 232, -5]],
};

function Snapshots({ photos }) {
  return (
    <View style={[styles.slide, { backgroundColor: '#FFEFC2' }]}>
      <Sprinkles />
      <Text style={[styles.heading, styles.top]}>snapshots</Text>
      {photos.map((win, i) => {
        const [left, top, tilt] = SNAP_SPOTS[photos.length][i];
        return (
          <View key={win.id} style={[styles.snap, { left, top, transform: [{ rotate: `${tilt}deg` }] }]}>
            <Image source={{ uri: photoUri(win.photo) }} style={{ width: 116, height: 112, borderRadius: 4 }} />
            <Text style={styles.snapText} numberOfLines={1}>{win.text}</Text>
            <View style={[styles.tape, { backgroundColor: sparkleColors[i] }]} />
          </View>
        );
      })}
    </View>
  );
}

// Up to 4 big wins share a slide: [x, y, size].
const BIG_SPOTS = {
  1: [[42, 62, 236]],
  2: [[14, 58, 146], [158, 212, 146]],
  3: [[14, 58, 138], [168, 58, 138], [91, 222, 138]],
  4: [[14, 58, 138], [168, 58, 138], [14, 222, 138], [168, 222, 138]],
};
const BIG_SHAPES = ['star', 'heart', 'flower', 'drop'];

function BigWins({ wins }) {
  const background = '#E2D5FF';
  const alone = wins.length === 1;
  return (
    <View style={[styles.slide, { backgroundColor: background }]}>
      <Text style={[styles.heading, styles.top]}>{alone ? 'big win of the week' : 'big wins of the week'}</Text>
      {wins.map((win, i) => {
        const [left, top, size] = BIG_SPOTS[wins.length][i];
        return (
          <View key={win.id} style={{ position: 'absolute', left, top, width: size }}>
            <ShapedPhoto win={win} shape={BIG_SHAPES[i]} size={size} background={background} color={sparkleColors[i]} />
            <Text style={alone ? styles.winTitle : styles.bigText} numberOfLines={alone ? 2 : 1}>{win.text}</Text>
          </View>
        );
      })}
      <Sprinkles />
    </View>
  );
}

function QuietWins({ wins }) {
  return (
    <View style={[styles.slide, { backgroundColor: '#FFDCE9', padding: 28 }]}>
      <Sprinkles />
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
      <Sprinkles />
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

// Take some photos, starting from a different one so each slide feels new.
const take = (photos, most, start) =>
  Array.from({ length: Math.min(most, photos.length) }, (_, i) => photos[(start + i) % photos.length]);

// Look at the week and make as many slides as it needs, so nothing gets left out.
export function makeSlides(wins, name, label) {
  const photos = wins.filter((win) => win.photo);
  const quiet = wins.filter((win) => !win.photo && !win.big);
  const slides = [{ id: 'cover', view: <Cover photos={photos.slice(0, 5)} label={label} /> }];
  if (photos.length >= 2) {
    pages(photos, 12).forEach((page, i) => slides.push({ id: `photos${i}`, view: <Collage photos={page} /> }));
    slides.push({ id: 'shapes', view: <Shapes photos={take(photos, 5, 2)} /> });
  }
  if (photos.length >= 3) {
    slides.push({ id: 'bloom', view: <Bloom photos={take(photos, 5, 1)} /> });
    slides.push({ id: 'snaps', view: <Snapshots photos={take(photos, 4, 3)} /> });
  }
  pages(wins.filter((win) => win.big), 4).forEach((page, i) => slides.push({ id: `big${i}`, view: <BigWins wins={page} /> }));
  pages(quiet, 6).forEach((page, i) => slides.push({ id: `quiet${i}`, view: <QuietWins wins={page} /> }));
  slides.push({ id: 'tilly', view: <TillySlide count={wins.length} name={name} /> });
  return slides;
}

const styles = StyleSheet.create({
  slide: { ...SLIDE, overflow: 'hidden' },
  top: { marginTop: 14 },
  round: { position: 'absolute', borderWidth: 4, borderColor: '#FFFFFF' },
  coverWords: { position: 'absolute', left: 20, right: 20, bottom: 20, alignItems: 'center' },
  middle: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  coverTitle: { textAlign: 'center', fontFamily: fonts.title, fontSize: 39, lineHeight: 42, color: colors.ink },
  heading: { textAlign: 'center', fontFamily: fonts.title, fontSize: 33, lineHeight: 40, color: colors.ink },
  winTitle: { textAlign: 'center', fontFamily: fonts.title, fontSize: 32, lineHeight: 35, color: colors.ink },
  note: { marginTop: 4, textAlign: 'center', fontFamily: fonts.body, fontSize: 14, color: colors.ink },
  tile: { flex: 1, borderRadius: 16, overflow: 'hidden', justifyContent: 'flex-end', alignItems: 'flex-start', backgroundColor: colors.lilac },
  caption: { maxWidth: '90%', margin: 5, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 9, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.88)', fontFamily: fonts.medium, fontSize: 10.5, color: colors.ink },
  snap: { position: 'absolute', width: 132, height: 148, padding: 8, borderRadius: 8, backgroundColor: '#FFFFFF' },
  snapText: { marginTop: 5, textAlign: 'center', fontFamily: fonts.title, fontSize: 15, lineHeight: 19, color: colors.ink },
  tape: { position: 'absolute', top: -7, left: 44, width: 44, height: 14, borderRadius: 3, opacity: 0.6 },
  bigText: { marginTop: 1, textAlign: 'center', fontFamily: fonts.title, fontSize: 19, lineHeight: 23, color: colors.ink },
  quietRow: { height: 46, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderTopColor: '#EFBFD2' },
  quietText: { flex: 1, fontFamily: fonts.body, fontSize: 17, color: colors.ink },
});