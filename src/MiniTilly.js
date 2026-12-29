import Svg, { G, Path } from 'react-native-svg';
import { leaf, teardrop } from './shapes';
import { colors } from './theme';

const SKINS = ['#FCDCE8', '#E4DAFB', '#CDEEDF', '#D5E9FB', '#FDEBC4'];

// One finished week. More wins make a bigger drop.
export default function MiniTilly({ count, index, size = 48 }) {
  const n = Math.min(count, 24);
  const h = 17 + n * 0.55;
  const w = 8.5 + n * 0.22;
  return (
    <Svg width={size} height={size * 1.1} viewBox="-22 -46 44 48.4">
      <Path d={leaf(0, -h - 1, -0.6, 9) + leaf(0, -h - 1, Math.PI + 0.6, 9)} fill="#84BFA3" />
      <Path d={teardrop(w, h)} fill={SKINS[index % 5]} stroke="#A892CF" strokeWidth="0.8" />
      <G transform={`translate(0 ${-h * 0.36})`}>
        <Path d="M-3.4 -1.4V-1M3.4 -1.4V-1" stroke={colors.ink} strokeWidth="1.6" strokeLinecap="round" />
        <Path d="M-2 1.6Q0 3.6 2 1.6" fill="none" stroke={colors.ink} strokeWidth="1" strokeLinecap="round" />
      </G>
    </Svg>
  );
}
