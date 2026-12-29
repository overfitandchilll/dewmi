// The math behind Tilly. Every function returns an SVG path: text that says where to draw.
const round = (v) => Math.round(v * 10) / 10;

// A four-pointed sparkle at x, y.
export function sparkle(x, y, size) {
  const p = (dx, dy) => `${round(x + dx * size)} ${round(y + dy * size)} `;
  return (
    'M' + p(0, -12) +
    'C' + p(1, -3.4) + p(3.4, -1) + p(12, 0) +
    'C' + p(3.4, 1) + p(1, 3.4) + p(0, 12) +
    'C' + p(-1, 3.4) + p(-3.4, 1) + p(-12, 0) +
    'C' + p(-3.4, -1) + p(-1, -3.4) + p(0, -12) + 'Z'
  );
}

// A leaf that starts at x, y and points along an angle.
export function leaf(x, y, angle, length) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const wide = length * 0.36;
  const p = (along, across) =>
    `${round(x + cos * length * along - sin * wide * across)} ` +
    `${round(y + sin * length * along + cos * wide * across)} `;
  return (
    'M' + p(0, 0) + 'C' + p(0.25, 1) + p(0.7, 0.9) + p(1, 0) +
    'C' + p(0.7, -0.9) + p(0.25, -1) + p(0, 0) + 'Z'
  );
}

// A teardrop standing on y = 0. w is half its width, h is its height.
export function teardrop(w, h) {
  const p = (x, y) => `${round(x * w)} ${round(-y * h)} `;
  return (
    'M' + p(0, 1) + 'C' + p(0.16, 0.8) + p(1, 0.66) + p(1, 0.34) +
    'C' + p(1, 0.08) + p(0.62, 0) + p(0, 0) +
    'C' + p(-0.62, 0) + p(-1, 0.08) + p(-1, 0.34) +
    'C' + p(-1, 0.66) + p(-0.16, 0.8) + p(0, 1) + 'Z'
  );
}

// Where each sparkle rests inside the jar.
const SPOTS = [
  [-54, 20], [34, 18], [-76, 16], [78, 17], [12, 22], [-32, 19], [56, 21], [-10, 18],
  [-72, -6], [72, -4], [-84, -28], [84, -30], [-78, -54], [79, -58], [-83, -84], [82, -90],
  [-74, -112], [75, -118], [-46, 4], [48, 3], [-82, -140], [81, -144], [-62, -134], [60, -140],
];

// One path for each of the five sparkle colors.
export function jarSparkles(count) {
  const paths = ['', '', '', '', ''];
  SPOTS.slice(0, count).forEach(([x, y], i) => {
    paths[i % 5] += sparkle(x, y, 0.82 + ((i * 7) % 5) * 0.07);
  });
  return paths;
}

// All of Tilly's parts for a number of wins. More wins = taller, wider, more leaves.
export function tilly(count, happy) {
  const n = Math.min(count, 24);
  const h = 58 + n * 2.5;
  const w = 30 + n * 0.95;
  const stem = 12 + n * 1.8;

  let leftLeaves = '';
  let rightLeaves = '';
  let pinkTips = '';
  let goldTips = '';
  const pairs = 1 + Math.floor(n / 8);
  for (let i = 0; i < pairs; i++) {
    const t = pairs === 1 ? 1 : 0.3 + (0.7 * i) / (pairs - 1);
    const y = -h - stem * t;
    const x = 2 * t - 4 * t * (1 - t);
    const length = 30 - 9 * t + n * 0.12;
    const up = 0.12 - 1.05 * t;
    leftLeaves += leaf(x, y, Math.PI - up, length);
    rightLeaves += leaf(x, y, up, length);
    const tip = (angle) =>
      sparkle(x + Math.cos(angle) * (length + 5), y + Math.sin(angle) * (length + 5), 0.6);
    if (i % 2) {
      pinkTips += tip(Math.PI - up);
      goldTips += tip(up);
    } else {
      goldTips += tip(Math.PI - up);
      pinkTips += tip(up);
    }
  }

  const armAngle = happy ? -0.95 : 0.55;
  const armLength = 15 + n * 0.35;
  return {
    body: teardrop(w, h),
    stem: `M0 ${round(-h + 3)}Q-5 ${round(-h - stem / 2)} 2 ${round(-h - stem)}`,
    shine: `M${round(-0.66 * w)} ${round(-0.52 * h)}Q${round(-0.5 * w)} ${round(-0.66 * h)} ${round(-0.3 * w)} ${round(-0.74 * h)}`,
    leftLeaves,
    rightLeaves,
    pinkTips,
    goldTips,
    arms:
      leaf(w * 0.93, -h * 0.3, armAngle, armLength) +
      leaf(-w * 0.93, -h * 0.3, Math.PI - armAngle, armLength),
    faceY: round(-h * 0.36),
    faceSize: w / 25,
    eyes: happy ? 'M-10 -1Q-6.5 -6 -3 -1M3 -1Q6.5 -6 10 -1' : 'M-6.5 -3V-2M6.5 -3V-2',
    mouth: happy ? 'M-5.5 4Q0 14 5.5 4Z' : 'M-3.5 5Q0 7.5 3.5 5',
  };
}
