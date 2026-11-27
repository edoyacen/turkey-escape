// One job: the autumn palette, stage distances and tuning constants.
export const W = 1280;
export const H = 720;
export const GROUND_Y = 548;
export const TURKEY_X = 330;

export const AUTUMN = {
  skyTop: '#2b1d2e',
  skyLow: '#e98b4e',
  barn: '#8d3b2c',
  hay: '#d8a449',
  leaf: '#c9622f',
  tile: '#d8cdbf',
  steel: '#9aa7ad',
  ink: '#2a1a16',
  cream: '#fff2d4',
  danger: '#ff6b52',
};

export const STAGES = [
  { name: 'FARMYARD', from: 0, level: 'yard' },
  { name: 'BARNYARD', from: 1400, level: 'barn' },
  { name: 'THE KITCHEN', from: 3000, level: 'kitchen' },
];

export const OBSTACLES = [
  { kind: 'fence', at: 620, width: 92 },
  { kind: 'knife', at: 1100, width: 120 },
  { kind: 'hay', at: 1680, width: 110 },
  { kind: 'oven', at: 2260, width: 150 },
  { kind: 'knife', at: 2720, width: 130 },
  { kind: 'knife', at: 3060, width: 130 },
  { kind: 'oven', at: 3300, width: 150 },
  { kind: 'fence', at: 3820, width: 100 },
  { kind: 'knife', at: 4300, width: 130 },
  { kind: 'oven', at: 4800, width: 160 },
];

export function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

export function stageFor(distance) {
  let stage = STAGES[0];
  for (const candidate of STAGES) if (distance >= candidate.from) stage = candidate;
  return stage;
}
