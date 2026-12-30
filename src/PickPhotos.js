import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from './Button';
import { photoUri } from './photos';
import { colors, fonts } from './theme';

// A sheet with every photo from the week. Tap one to leave it out or put it back.
export default function PickPhotos({ visible, wins, hidden, onToggle, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.page}>
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel="Close" />
        <View style={styles.sheet}>
          <Text style={styles.title}>pick your photos</Text>
          <Text style={styles.note}>Tap a photo to leave it out or put it back.</Text>
          <ScrollView style={{ maxHeight: 340 }} contentContainerStyle={styles.grid}>
            {wins.map((win) => {
              const on = !hidden.includes(win.id);
              return (
                <Pressable
                  key={win.id}
                  onPress={() => onToggle(win.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  accessibilityLabel={win.text}
                  style={[styles.frame, on && { borderColor: colors.ink }]}
                >
                  <Image source={{ uri: photoUri(win.photo) }} style={[styles.photo, !on && { opacity: 0.3 }]} />
                  {on && <Text style={styles.tick}>✓</Text>}
                </Pressable>
              );
            })}
          </ScrollView>
          <Button label="Done" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: 'rgba(74,58,99,0.38)' },
  sheet: { padding: 24, paddingBottom: 36, gap: 12, backgroundColor: '#FFFBFE', borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.ink },
  note: { fontFamily: fonts.body, fontSize: 16, color: colors.soft },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  frame: { width: 98, height: 98, padding: 3, borderRadius: 22, borderWidth: 2.5, borderColor: 'transparent' },
  photo: { flex: 1, borderRadius: 16 },
  tick: { position: 'absolute', right: 7, top: 7, width: 24, height: 24, borderRadius: 12, overflow: 'hidden', textAlign: 'center', lineHeight: 24, fontSize: 14, fontFamily: fonts.bold, color: colors.white, backgroundColor: colors.ink },
});
