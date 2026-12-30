import { Image, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { photoUri } from './photos';
import { leaf, sparkle } from './shapes';
import { colors, sparkleColors } from './theme';

// A flower outline with 8 round petals.
function flower() {
  const point = (i) => {
    const angle = (i * Math.PI) / 4;
    return `${(50 + 40 * Math.cos(angle)).toFixed(1)} ${(50 + 40 * Math.sin(angle)).toFixed(1)}`;
  };
  let path = `M${point(0)}`;
  for (let i = 1; i <= 8; i++) path += `A16.5 16.5 0 0 1 ${point(i)}`;
  return path + 'Z';
}

// A chubby star with soft corners.
function star() {
  const point = (i) => {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const reach = i % 2 ? 25 : 60;
    return [50 + reach * Math.cos(angle), 55 + reach * Math.sin(angle)];
  };
  const middle = (i) => {
    const [a, b] = [point(i), point(i + 1)];
    return `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  };
  let path = `M${middle(0)}`;
  for (let i = 1; i <= 10; i++) path += `Q${point(i).map((v) => v.toFixed(1)).join(' ')} ${middle(i)}`;
  return path + 'Z';
}

const SHAPES = {
  flower: flower(),
  star: star(),
  heart: 'M50 94C20 73 4 54 4 34C4 17 16 7 29 7C38 7 46 12 50 20C54 12 62 7 71 7C84 7 96 17 96 34C96 54 80 73 50 94Z',
  drop: 'M50 3C57.4 21.8 96 35 96 65C96 89.5 78.5 97 50 97C21.5 97 4 89.5 4 65C4 35 42.6 21.8 50 3Z',
};

// A photo cut into a shape. It works like a cookie cutter: the slide's own color covers the corners.
export function ShapedPhoto({ win, shape, size, background, color, style }) {
  return (
    <View style={[{ width: size, height: size }, style]}>
      <View style={[styles.inside, { backgroundColor: color }]}>
        {win.photo && <Image source={{ uri: photoUri(win.photo) }} style={{ flex: 1 }} resizeMode="cover" />}
      </View>
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 100 100">
        {!win.photo && <Path d={sparkle(50, 52, 1.7)} fill="#FFFFFF" />}
        <Path d={`M-1 -1H101V101H-1Z${SHAPES[shape]}`} fill={background} fillRule="evenodd" />
        <Path d={SHAPES[shape]} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

// Little sparkles, hearts and dots around the edges of a slide: [x, y, size, color, kind].
const EDGES = [
  [22, 26, 0.95, 5], [46, 14, 0.4, 2], [296, 24, 0.75, 2], [309, 50, 0.4, 5], [12, 74, 2.6, 0, 'dot'], [309, 84, 3, 1, 'dot'],
  [10, 205, 0.5, 5], [311, 212, 0.55, 5], [160, 392, 0.4, 5], [13, 386, 0.75, 2], [40, 393, 2.4, 3, 'dot'],
  [307, 386, 0.8, 5], [280, 393, 0.36, 0], [12, 330, 0.42, 1], [310, 318, 2.6, 4, 'dot'], [86, 11, 2.2, 4, 'dot'], [234, 12, 2.4, 3, 'dot'],
];

export function Sprinkles() {
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 320 400" pointerEvents="none">
      {EDGES.map(([x, y, size, color, kind], i) => {
        const fill = sparkleColors[color] ?? '#FFFFFF';
        return kind === 'dot' ? <Circle key={i} cx={x} cy={y} r={size} fill={fill} /> : <Path key={i} d={sparkle(x, y, size)} fill={fill} />;
      })}
    </Svg>
  );
}

// The smiling middle of the flower slide, with its stem and leaves.
export function FlowerFace({ y, r }) {
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 320 400" pointerEvents="none">
      <G transform={`translate(160 ${y})`}>
        <Circle r={r} fill="#FFE59A" stroke="#FFFFFF" strokeWidth="4" />
        <G transform={`scale(${r / 26})`}>
          <Circle cx="-13" cy="4" r="3.4" fill="#F7A9C6" />
          <Circle cx="13" cy="4" r="3.4" fill="#F7A9C6" />
          <Path d="M-10 -2Q-7 -7 -4 -2M4 -2Q7 -7 10 -2" fill="none" stroke={colors.ink} strokeWidth="2.4" strokeLinecap="round" />
          <Path d="M-5 4Q0 13 5 4Z" fill="#B2486F" stroke={colors.ink} strokeWidth="1.6" strokeLinejoin="round" />
        </G>
      </G>
    </Svg>
  );
}

export function FlowerStem({ y }) {
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 320 400" pointerEvents="none">
      <Path d={`M160 ${y}Q152 350 160 404`} fill="none" stroke="#74B296" strokeWidth="6" strokeLinecap="round" />
      <Path d={leaf(158, 394, -0.42, 58)} fill="#74B296" />
      <Path d={leaf(158, 394, Math.PI + 0.42, 58)} fill="#94CBAF" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  inside: { position: 'absolute', left: 1, top: 1, right: 1, bottom: 1, overflow: 'hidden' },
});