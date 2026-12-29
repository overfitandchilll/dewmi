import { File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

// Open the photo library and give back the photo's address, or null if you cancel.
export async function pickPhoto() {
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
  return result.canceled ? null : result.assets[0].uri;
}

// Copy the photo into Dewmi's own folder, so it stays even if you delete the original.
export async function keepPhoto(uri) {
  const ending = uri.split('.').pop().toLowerCase();
  const name = `win-${Date.now()}.${ending}`;
  await new File(uri).copy(new File(Paths.document, name));
  return name;
}

// We only save the file's name. The folder's address can change when the app updates.
export function photoUri(name) {
  return new File(Paths.document, name).uri;
}

export function deletePhoto(name) {
  const file = new File(Paths.document, name);
  if (file.exists) file.delete();
}
