import { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Button from './Button';
import Sparkle from './Sparkle';
import { keepPhoto, pickPhoto } from './photos';
import { colors, fonts } from './theme';

export default function AddWin({ visible, onClose, onAdd }) {
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState(null);
  const [big, setBig] = useState(false);
  const [saving, setSaving] = useState(false);

  function reset() {
    setText('');
    setPhoto(null);
    setBig(false);
  }

  async function choosePhoto() {
    const uri = await pickPhoto();
    if (uri) setPhoto(uri);
  }

  async function dropIn() {
    setSaving(true);
    try {
      const name = photo ? await keepPhoto(photo) : null;
      await onAdd(text.trim(), name, big);
      reset();
    } catch (error) {
      Alert.alert('That did not save', 'Please try again, or pick a different photo.');
    }
    setSaving(false);
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.page} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable style={{ flex: 1 }} onPress={onClose} accessibilityLabel="Close" />
        <View style={styles.sheet}>
          <Text style={styles.title}>what did you do?</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Watered the plants"
            placeholderTextColor="#85779F"
            maxLength={40}
            autoFocus
            style={styles.input}
            accessibilityLabel="What did you do?"
          />
          <Pressable style={styles.row} onPress={choosePhoto} accessibilityRole="button">
            <Text style={styles.rowText}>{photo ? 'Change the photo' : 'Add a photo'}</Text>
            {photo ? <Image source={{ uri: photo }} style={styles.photo} /> : <Text style={styles.plus}>+</Text>}
          </Pressable>
          <Pressable
            style={[styles.row, big && { backgroundColor: colors.butter }]}
            onPress={() => setBig(!big)}
            accessibilityRole="switch"
            accessibilityState={{ checked: big }}
          >
            <Text style={styles.rowText}>This was a big one</Text>
            <Sparkle color={big ? '#EFC45C' : 'none'} outline={colors.ink} size={26} />
          </Pressable>
          <Button label={saving ? 'Dropping it in' : 'Drop it in'} onPress={dropIn} disabled={saving || text.trim() === ''} />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: 'rgba(74,58,99,0.38)' },
  sheet: { padding: 24, paddingBottom: 36, gap: 12, backgroundColor: '#FFFBFE', borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  title: { fontFamily: fonts.title, fontSize: 32, color: colors.ink },
  input: { height: 54, paddingHorizontal: 18, borderRadius: 18, borderWidth: 1.5, borderColor: '#B7A2DC', fontFamily: fonts.body, fontSize: 17, color: colors.ink },
  row: { height: 60, paddingHorizontal: 18, borderRadius: 18, backgroundColor: '#F4EEFB', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowText: { fontFamily: fonts.body, fontSize: 17, color: colors.ink },
  photo: { width: 44, height: 44, borderRadius: 14 },
  plus: { fontFamily: fonts.body, fontSize: 28, color: colors.ink },
});
