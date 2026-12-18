export type FormationId = '3-2-1' | '3-1-2';
export type Position = 'GK' | 'DF' | 'MF' | 'FW';
export type SquadRole = 'Main' | 'Sub';

export interface Player {
  id: string;
  name: string;
  number: string;
  photo: string | null;
  objectPosition?: string;
  trait: string;
  position: Position;
  role: SquadRole;
}

export interface PitchSlot {
  slotId: string;
  position: Position;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
}

export interface FormationConfig {
  id: FormationId;
  label: string;
  subtitle: string;
  slots: PitchSlot[];
  players: Player[];
}

interface RawRow {
  name: string;
  number: string;
  photoKey: string;
  trait: string;
  position: Position;
  role: SquadRole;
}

const PHOTO_MAP: Record<string, { src: string; objectPosition: string }> = {
  dinh: { src: '/assets/dinh.jpg', objectPosition: '50% 42%' },
  ta: { src: '/assets/ta.jpg', objectPosition: '50% 34%' },
  duc_tuan: { src: '/assets/duc_tuan.jpg', objectPosition: '50% 24%' },
};

function mapRows(rows: RawRow[]): Player[] {
  return rows.map((row) => {
    const cleanName = row.name.trim();
    const photoInfo = row.photoKey ? PHOTO_MAP[row.photoKey] : undefined;
    return {
      id: `p-${row.number.trim()}`,
      name: cleanName,
      number: row.number.trim(),
      photo: photoInfo ? photoInfo.src : null,
      objectPosition: photoInfo?.objectPosition,
      trait: row.trait.trim(),
      position: row.position,
      role: row.role,
    };
  });
}

// Data synchronized directly from d:\Doi Hinh\3-2-1.csv
// Main DF order: N.Tr Sơn (Left DF) -> Tùng Dương (Center DF) -> Dương (Right DF)
const RAW_321: RawRow[] = [
  { name: 'Định gió tai', number: '36', photoKey: 'dinh', trait: 'Khôn nhà dại chợ', position: 'DF', role: 'Sub' },
  { name: 'Duy Khánh', number: '10', photoKey: '', trait: 'Không biết', position: 'MF', role: 'Sub' },
  { name: 'Tiến Đạt', number: '02', photoKey: '', trait: 'Không biết', position: 'FW', role: 'Main' },
  { name: 'N.Tr Sơn', number: '14', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'Tùng Dương', number: '16', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'Tuấn Anhh', number: '41', photoKey: 'ta', trait: 'Chịu', position: 'DF', role: 'Sub' },
  { name: 'Thành Đạt', number: '6', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Sub' },
  { name: 'Lee Sang', number: '26', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Sub' },
  { name: 'Anh Duy', number: '15', photoKey: '', trait: 'Không biết', position: 'GK', role: 'Main' },
  { name: 'Hiến Nguyễn', number: '12', photoKey: '', trait: 'Không biết', position: 'MF', role: 'Sub' },
  { name: 'Văn Sỹ', number: '89', photoKey: '', trait: 'Không biết', position: 'MF', role: 'Main' },
  { name: 'Dương', number: '21', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'VNTuaNost', number: '23', photoKey: 'duc_tuan', trait: 'Quá ô kê', position: 'MF', role: 'Main' },
];

// Data synchronized directly from d:\Doi Hinh\3-1-2.csv
// Main DF order: N.Tr Sơn (Left DF) -> Tùng Dương (Center DF) -> Dương (Right DF)
const RAW_312: RawRow[] = [
  { name: 'Định gió tai', number: '36', photoKey: 'dinh', trait: 'Khôn nhà dại chợ', position: 'FW', role: 'Sub' },
  { name: 'Duy Khánh', number: '10', photoKey: '', trait: 'Không biết', position: 'FW', role: 'Sub' },
  { name: 'Tiến Đạt', number: '02', photoKey: '', trait: 'Không biết', position: 'FW', role: 'Main' },
  { name: 'N.Tr Sơn', number: '14', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'Tùng Dương', number: '16', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'Tuấn Anhh', number: '41', photoKey: 'ta', trait: 'Chịu', position: 'DF', role: 'Sub' },
  { name: 'Thành Đạt', number: '6', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Sub' },
  { name: 'Lee Sang', number: '26', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Sub' },
  { name: 'Anh Duy', number: '15', photoKey: '', trait: 'Không biết', position: 'GK', role: 'Main' },
  { name: 'Hiến Nguyễn', number: '12', photoKey: '', trait: 'Không biết', position: 'FW', role: 'Sub' },
  { name: 'Văn Sỹ', number: '89', photoKey: '', trait: 'Không biết', position: 'FW', role: 'Main' },
  { name: 'Dương', number: '21', photoKey: '', trait: 'Không biết', position: 'DF', role: 'Main' },
  { name: 'VNTuaNost', number: '23', photoKey: 'duc_tuan', trait: 'Quá ô kê', position: 'MF', role: 'Main' },
];

export const FORMATIONS: Record<FormationId, FormationConfig> = {
  '3-2-1': {
    id: '3-2-1',
    label: '3 - 2 - 1',
    subtitle: 'Đội hình chính',
    slots: [
      { slotId: 'fw-1', position: 'FW', label: 'Tiền đạo', x: 50, y: 14 },
      { slotId: 'mf-1', position: 'MF', label: 'Tiền vệ trái', x: 29, y: 38.5 },
      { slotId: 'mf-2', position: 'MF', label: 'Tiền vệ phải', x: 71, y: 38.5 },
      { slotId: 'df-1', position: 'DF', label: 'Hậu vệ trái', x: 18, y: 61.5 },
      { slotId: 'df-2', position: 'DF', label: 'Trung vệ', x: 50, y: 63 },
      { slotId: 'df-3', position: 'DF', label: 'Hậu vệ phải', x: 82, y: 61.5 },
      { slotId: 'gk-1', position: 'GK', label: 'Thủ môn', x: 50, y: 85 },
    ],
    players: mapRows(RAW_321),
  },
  '3-1-2': {
    id: '3-1-2',
    label: '3 - 1 - 2',
    subtitle: 'Tấn công biên',
    slots: [
      { slotId: 'fw-1', position: 'FW', label: 'Tiền đạo trái', x: 32, y: 15 },
      { slotId: 'fw-2', position: 'FW', label: 'Tiền đạo phải', x: 68, y: 15 },
      { slotId: 'mf-1', position: 'MF', label: 'Tiền vệ trung tâm', x: 50, y: 38.5 },
      { slotId: 'df-1', position: 'DF', label: 'Hậu vệ trái', x: 18, y: 61.5 },
      { slotId: 'df-2', position: 'DF', label: 'Trung vệ', x: 50, y: 63 },
      { slotId: 'df-3', position: 'DF', label: 'Hậu vệ phải', x: 82, y: 61.5 },
      { slotId: 'gk-1', position: 'GK', label: 'Thủ môn', x: 50, y: 85 },
    ],
    players: mapRows(RAW_312),
  },
};

export interface AssignedLineup {
  starters: { slot: PitchSlot; player: Player }[];
  subs: Player[];
}

export function buildInitialLineup(formationId: FormationId): AssignedLineup {
  const config = FORMATIONS[formationId];
  const mainsByPos: Record<Position, Player[]> = { GK: [], DF: [], MF: [], FW: [] };
  const subs: Player[] = [];

  for (const p of config.players) {
    if (p.role === 'Main') {
      mainsByPos[p.position].push(p);
    } else {
      subs.push(p);
    }
  }

  const starters = config.slots.map((slot) => {
    const candidate = mainsByPos[slot.position].shift() ?? subs.shift()!;
    return { slot, player: candidate };
  });

  // Any leftover mains (should be 0 for valid CSV) go to subs
  Object.values(mainsByPos).forEach((arr) => subs.push(...arr));

  return { starters, subs };
}

export const POSITION_META: Record<Position, { label: string; color: string; badgeBg: string }> = {
  GK: { label: 'Thủ môn', color: '#F5C542', badgeBg: 'bg-amber-500/25 text-amber-200 border-amber-400/50' },
  DF: { label: 'Hậu vệ', color: '#6BB6E8', badgeBg: 'bg-sky-500/25 text-sky-200 border-sky-400/50' },
  MF: { label: 'Tiền vệ', color: '#34D399', badgeBg: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50' },
  FW: { label: 'Tiền đạo', color: '#FB7185', badgeBg: 'bg-rose-500/25 text-rose-200 border-rose-400/50' },
};

export const TET_COUPLETS = {
  right: ['Xuân Đinh Mùi,', 'khai trận đại thắng'],
  left: ['Trẻ Văn Quán,', 'giữ lửa vinh quang'],
};
