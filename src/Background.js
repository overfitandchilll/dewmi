import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';
import Twinkles from './Twinkles';

// Two soft gradients on top of each other make the opal look. Add twinkle for moving sparkles.
export default function Background({ children, style, twinkle = false }) {
  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <LinearGradient
        colors={['#FFC0DB', '#DCC9FF', '#B5DFFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(255,214,190,0)', 'rgba(255,214,190,0.95)']}
        start={{ x: 0.45, y: 0.82 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {twinkle && <Twinkles />}
      {children}
    </View>
  );
}