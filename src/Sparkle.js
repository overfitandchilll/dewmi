import Svg, { Path } from 'react-native-svg';
import { sparkle } from './shapes';

export default function Sparkle({ color, size = 20, outline, style }) {
  return (
    <Svg width={size} height={size} viewBox="-13 -13 26 26" style={style}>
      <Path d={sparkle(0, 0, 1)} fill={color} stroke={outline} strokeWidth={outline ? 1.5 : 0} />
    </Svg>
  );
}
