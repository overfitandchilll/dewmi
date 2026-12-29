import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { jarSparkles, sparkle, tilly } from './shapes';
import { colors, sparkleColors } from './theme';

const VIEW = '-130 -250 260 300'; // left, top, width and height of the drawing
const JAR =
  'M-62 -192V-182C-62 -172 -96 -168 -96 -138V2Q-96 34 -64 34H64Q96 34 96 2V-138C96 -168 62 -172 62 -182V-192Z';

// count = how many wins, happy = big smile, drops = goes up by one each time a win is added
export default function TillyJar({ count, happy = false, drops = 0, size = 280 }) {
  const fall = useRef(new Animated.Value(0)).current;
  const squish = useRef(new Animated.Value(0)).current;
  const height = size * (300 / 260);
  const t = tilly(count, happy);

  useEffect(() => {
    if (drops === 0) return;
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion || cancelled) return;
      fall.setValue(0);
      squish.setValue(0);
      Animated.sequence([
        Animated.timing(fall, { toValue: 1, duration: 850, easing: Easing.in(Easing.quad), useNativeDriver: true }),
        Animated.timing(squish, { toValue: 1, duration: 1600, easing: Easing.linear, useNativeDriver: true }),
      ]).start();
    });
    return () => {
      cancelled = true;
    };
  }, [drops]);

  const bounce = [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1];
  const scaleX = squish.interpolate({ inputRange: bounce, outputRange: [1, 1.13, 0.92, 1.08, 0.96, 1.04, 0.99, 1] });
  const scaleY = squish.interpolate({ inputRange: bounce, outputRange: [1, 0.84, 1.11, 0.92, 1.05, 0.97, 1.01, 1] });
  const dropY = fall.interpolate({ inputRange: [0, 1], outputRange: [-height * 0.12, height * 0.6] });
  const dropOpacity = fall.interpolate({ inputRange: [0, 0.01, 0.95, 1], outputRange: [0, 1, 1, 0] });

  return (
    <View
      style={{ width: size, height }}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Your drop in its jar with ${count} sparkles`}
    >
      {/* 1. The glass at the back */}
      <Svg style={StyleSheet.absoluteFill} viewBox={VIEW}>
        <Defs>
          <LinearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
            <Stop offset="0.3" stopColor="#FFD6E7" stopOpacity="0.7" />
            <Stop offset="0.58" stopColor="#D5CAFF" stopOpacity="0.65" />
            <Stop offset="0.82" stopColor="#C2E6FF" stopOpacity="0.75" />
            <Stop offset="1" stopColor="#FFE7CC" stopOpacity="0.85" />
          </LinearGradient>
        </Defs>
        <Ellipse cx="0" cy="37" rx="84" ry="6" fill="#C9BBE6" opacity="0.5" />
        <Path d={JAR} fill="url(#glass)" stroke="#B7A2DC" strokeWidth="2" />
        <Path d="M-82 -128V-46" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
      </Svg>

      {/* 2. Tilly, in a layer of her own so she can squish */}
      <Animated.View
        style={[StyleSheet.absoluteFill, { transformOrigin: '50% 88%', transform: [{ scaleX }, { scaleY }] }]}
      >
        <Svg style={StyleSheet.absoluteFill} viewBox={VIEW}>
          <Defs>
            <RadialGradient id="skin" cx="0.36" cy="0.4" r="0.75">
              <Stop offset="0" stopColor="#FFFFFF" />
              <Stop offset="0.42" stopColor="#DDF6EC" />
              <Stop offset="0.74" stopColor="#C5EBDC" />
              <Stop offset="1" stopColor="#CBD3F8" />
            </RadialGradient>
          </Defs>
          <G transform="translate(0 14)">
            <Path d={t.stem} fill="none" stroke="#6FA78D" strokeWidth="3" strokeLinecap="round" />
            <Path d={t.leftLeaves} fill="#94CBAF" />
            <Path d={t.rightLeaves} fill="#74B296" />
            <Path d={t.pinkTips} fill={sparkleColors[0]} />
            <Path d={t.goldTips} fill={sparkleColors[2]} />
            <Path d={t.arms} fill="#84BFA3" />
            <Path d={t.body} fill="url(#skin)" stroke="#8FC9B3" strokeWidth="1.8" strokeLinejoin="round" />
            <Path d={t.shine} fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            <G transform={`translate(0 ${t.faceY}) scale(${t.faceSize})`}>
              <Ellipse cx="-12" cy="4" rx="4" ry="2.6" fill="#F7A9C6" opacity={happy ? 0.95 : 0.6} />
              <Ellipse cx="12" cy="4" rx="4" ry="2.6" fill="#F7A9C6" opacity={happy ? 0.95 : 0.6} />
              <Path d={t.eyes} fill="none" stroke={colors.ink} strokeWidth="2.6" strokeLinecap="round" />
              <Path
                d={t.mouth}
                fill={happy ? '#B2486F' : 'none'}
                stroke={colors.ink}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </G>
          </G>
        </Svg>
      </Animated.View>

      {/* 3. The sparkles and the lid in front */}
      <Svg style={StyleSheet.absoluteFill} viewBox={VIEW}>
        {jarSparkles(count).map((d, i) => (d ? <Path key={i} d={d} fill={sparkleColors[i]} /> : null))}
        <Rect x="-70" y="-205" width="140" height="14" rx="7" fill="#FFFFFF" stroke="#B7A2DC" strokeWidth="2" />
      </Svg>

      {/* 4. The sparkle that falls in when you add a win */}
      <Animated.View
        pointerEvents="none"
        style={{ position: 'absolute', left: size / 2 - 20, opacity: dropOpacity, transform: [{ translateY: dropY }] }}
      >
        <Svg width={40} height={40} viewBox="-14 -14 28 28">
          <Path d={sparkle(0, 0, 1)} fill={sparkleColors[2]} stroke="#FFFFFF" strokeWidth="1" />
        </Svg>
      </Animated.View>
    </View>
  );
}
