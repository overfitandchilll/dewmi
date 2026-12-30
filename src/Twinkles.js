import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import Sparkle from './Sparkle';

// Where each sparkle sits: across %, down %, size, color, seconds for one twinkle.
const SPOTS = [
  [6, 9, 22, '#FFFFFF', 3.4], [20, 4, 13, '#FFE08A', 4.2], [80, 5, 15, '#FFFFFF', 3.8], [92, 14, 20, '#FFB3D1', 4.6],
  [3, 24, 14, '#C9B2FF', 5], [95, 31, 13, '#FFFFFF', 3.2], [2, 42, 18, '#FFFFFF', 4.4], [94, 47, 17, '#FFE08A', 5.2],
  [4, 60, 13, '#FFB3D1', 3.6], [95, 63, 21, '#FFFFFF', 4.8], [12, 75, 24, '#FFFFFF', 4], [30, 79, 14, '#FFE08A', 3.3],
  [50, 76, 18, '#FFFFFF', 5.4], [68, 80, 13, '#FFB3D1', 4.1], [86, 76, 23, '#FFFFFF', 3.7], [3, 89, 14, '#9ED4FF', 4.5],
  [94, 91, 16, '#FFFFFF', 3.9], [40, 97, 13, '#FFFFFF', 4.7], [74, 97, 15, '#C9B2FF', 5.1],
];

function Twinkle({ spot: [left, top, size, color, seconds], delay }) {
  const glow = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    let loop;
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion || loop === null) return;
      const to = (toValue) =>
        Animated.timing(glow, { toValue, duration: seconds * 500, easing: Easing.inOut(Easing.sin), useNativeDriver: true });
      loop = Animated.sequence([Animated.delay(delay), Animated.loop(Animated.sequence([to(1), to(0)]))]);
      loop.start();
    });
    return () => {
      loop?.stop();
      loop = null;
    };
  }, []);

  const opacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0.12, 1] });
  const scale = glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1.1] });
  const translateY = glow.interpolate({ inputRange: [0, 1], outputRange: [5, -5] });
  const rotate = glow.interpolate({ inputRange: [0, 1], outputRange: ['-18deg', '18deg'] });

  return (
    <Animated.View style={{ position: 'absolute', left: `${left}%`, top: `${top}%`, opacity, transform: [{ translateY }, { scale }, { rotate }] }}>
      <Sparkle color={color} size={size} />
    </Animated.View>
  );
}

// Soft sparkles behind the whole app. They hold still if Reduce Motion is on.
export default function Twinkles() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {SPOTS.map((spot, i) => (
        <Twinkle key={i} spot={spot} delay={(i % 7) * 350} />
      ))}
    </View>
  );
}
