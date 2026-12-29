import { Pressable, Text } from 'react-native';
import { colors, fonts } from './theme';

// One button for the whole app. Add light for the white version.
export default function Button({ label, onPress, light = false, disabled = false, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        {
          height: 56,
          borderRadius: 28,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: light ? colors.white : colors.ink,
          opacity: disabled ? 0.45 : pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <Text style={{ fontFamily: fonts.medium, fontSize: 18, color: light ? colors.ink : colors.white }}>{label}</Text>
    </Pressable>
  );
}
