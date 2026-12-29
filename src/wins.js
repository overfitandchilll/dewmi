import AsyncStorage from '@react-native-async-storage/async-storage';

// Save something on the phone, and read it back later.
export async function save(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function load(key, fallback) {
  const text = await AsyncStorage.getItem(key);
  return text === null ? fallback : JSON.parse(text);
}

// One win is a small object like this.
export function makeWin(text, photo = null, big = false) {
  return { id: String(Date.now()), text, photo, big, date: new Date().toISOString() };
}

// 'YYYY-MM-DD' in the phone's own time zone.
export function dayKey(date) {
  const d = new Date(date);
  const two = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

// The Monday that starts the week a date falls in.
export function weekStart(date) {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

export function winsInWeek(wins, date) {
  const week = dayKey(weekStart(date));
  return wins.filter((win) => dayKey(weekStart(win.date)) === week);
}

// 'Dec 28 to Jan 3'
export function weekLabel(date) {
  const first = weekStart(date);
  const last = new Date(first);
  last.setDate(last.getDate() + 6);
  const short = (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${short(first)} to ${short(last)}`;
}

// Every week from your first win until now, oldest first.
export function allWeeks(wins) {
  if (wins.length === 0) return [];
  const oldest = wins.reduce((a, b) => (a.date < b.date ? a : b));
  const weeks = [];
  const day = weekStart(oldest.date);
  const now = weekStart(new Date());
  while (day <= now) {
    weeks.push({ start: new Date(day), wins: winsInWeek(wins, day) });
    day.setDate(day.getDate() + 7);
  }
  return weeks;
}
