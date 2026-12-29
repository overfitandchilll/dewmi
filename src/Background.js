import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

// Two soft gradients on top of each other make the opal look.
export default function Background({ children, style }) {
  return (
    <View style={[{ overflow: 'hidden' }, style]}>
      <LinearGradient
        colors={['#FFD0E3', '#E3D8FF', '#C9E8FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={['rgba(255,226,190,0)', 'rgba(255,226,190,0.85)']}
        start={{ x: 0.45, y: 0.6 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}
