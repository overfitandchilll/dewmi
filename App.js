import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>hi, I'm dewmi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFD3E4' },
  title: { fontSize: 32, color: '#4A3A63' },
});