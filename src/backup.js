import * as DocumentPicker from 'expo-document-picker';
import { File, FileMode, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { dayKey } from './wins';

// A garden file is: 6 letters, the length of the list, the list itself, then every photo in order.
const START = 'DEWMI1';

// Turn text into bytes and back. Emoji and accents are written as codes, so nothing gets lost.
const toBytes = (text) =>
  Uint8Array.from(text.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')), (c) => c.charCodeAt(0));

function toText(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 8000) text += String.fromCharCode(...bytes.subarray(i, i + 8000));
  return text;
}

// Put every win and photo into one file. Photos go in one at a time, so a big garden is fine.
export async function makeGardenFile(wins, name) {
  const photos = wins
    .filter((win) => win.photo)
    .map((win) => new File(Paths.document, win.photo))
    .filter((photo) => photo.exists);
  const list = toBytes(JSON.stringify({ name, wins, photos: photos.map((photo) => ({ name: photo.name, size: photo.size })) }));

  const file = new File(Paths.cache, `Dewmi garden ${dayKey(new Date())}.dewmi`);
  file.create({ overwrite: true });
  const out = file.open(FileMode.WriteOnly);
  try {
    await out.writeBytes(toBytes(START + String(list.length).padStart(10, '0')));
    await out.writeBytes(list);
    for (const photo of photos) await out.writeBytes(await photo.bytes());
  } finally {
    out.close();
  }
  return file;
}

export async function shareGarden(wins, name) {
  const file = await makeGardenFile(wins, name);
  await Sharing.shareAsync(file.uri);
}

// Read a garden file, put its photos back, and return the wins. Throws if the file is not a garden.
export async function readGardenFile(file) {
  const input = file.open(FileMode.ReadOnly);
  try {
    const top = toText(await input.readBytes(16));
    const length = Number(top.slice(6));
    if (!top.startsWith(START) || !(length > 0) || length > file.size) throw new Error('That is not a Dewmi garden file.');

    const garden = JSON.parse(toText(await input.readBytes(length)));
    const total = garden.photos.reduce((sum, photo) => sum + photo.size, 16 + length);
    if (total !== file.size) throw new Error('This garden file is not complete. Try another copy.');

    for (const photo of garden.photos) {
      const bytes = await input.readBytes(photo.size);
      if (!/^win-\d+\.\w+$/.test(photo.name)) continue; // only ever write Dewmi's own photos
      const place = new File(Paths.document, photo.name);
      if (!place.exists) {
        place.create();
        place.write(bytes);
      }
    }
    return {
      name: String(garden.name || 'Tilly'),
      wins: garden.wins.filter((win) => win.id && typeof win.text === 'string' && !Number.isNaN(Date.parse(win.date))),
    };
  } finally {
    input.close();
  }
}

// Ask for a file, then read it. Gives back null if you cancel.
export async function pickGarden() {
  const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true });
  return result.canceled ? null : readGardenFile(new File(result.assets[0].uri));
}