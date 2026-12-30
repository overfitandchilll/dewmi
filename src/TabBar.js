import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { playSound } from './sounds';
import { colors, fonts } from './theme';

const ICONS = {
  jar: <Path d="M8 3h8M9 3v3C6 7 5 9 5 11v7a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-7c0-2-1-4-4-5V3" />,
  garden: (
    <>
      <Path d="M12 21V11M12 21c-4 0-6-2-6-5 3 0 6 2 6 5M12 21c4 0 6-2 6-5-3 0-6 2-6 5" />
      <Circle cx="12" cy="7" r="4" />
    </>
  ),
  recap: <Path d="M9 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M3 7v10M21 7v10" />,
};

// tabs looks like [{ id: 'jar', label: 'My jar' }, ...]
export default function TabBar({ tabs, current, onChange }) {
  return (
    <View style={styles.bar}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.id}
          onPress={() => { playSound('tap'); onChange(tab.id); }}
          accessibilityRole="tab"
          accessibilityState={{ selected: tab.id === current }}
          style={[styles.tab, tab.id === current && { backgroundColor: colors.lilac }]}
        >
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            {ICONS[tab.id]}
          </Svg>
          <Text style={styles.label}>{tab.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { marginTop: 14, padding: 5, flexDirection: 'row', gap: 4, borderRadius: 33, backgroundColor: colors.card },
  tab: { flex: 1, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', gap: 3 },
  label: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
});
