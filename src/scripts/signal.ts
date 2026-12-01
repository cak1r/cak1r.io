// Metni gerçek protokol kurallarıyla dalga biçimine çevirir.
// UART: 8N1, LSB önce. I²C: START, 0x3C adres + W, her bayttan sonra ACK, STOP.
// CAN 2.0A: standart çerçeve, CRC-15 (poly 0x4599), 5 aynı bitten sonra bit stuffing.

export type Proto = 'uart' | 'i2c' | 'can';
export interface Label { x: number; top: string; bottom: string }
export interface Wave { p1: string; p2: string; labels: Label[]; foot: string }

const X0 = 20, W = 680, XE = 700;
const hx = (b: number, n = 2) => '0x' + b.toString(16).toUpperCase().padStart(n, '0');
const ch = (b: number) => (b >= 32 && b < 127 ? String.fromCharCode(b) : '·');

type Seg = { x: number; v: number };
function step(segs: Seg[], yH: number, yL: number): string {
  let d = '', prev: number | null = null;
  segs.forEach((s, i) => {
    const y = s.v ? yH : yL;
    if (i === 0) d = `M${s.x.toFixed(1)} ${y}`;
    else if (s.v !== prev) d += ` H${s.x.toFixed(1)} V${y}`;
    prev = s.v;
  });
  return d + ` H${XE}`;
}

export function crc15(bits: number[]): number {
  let crc = 0;
  for (const b of bits) {
    const nx = b ^ ((crc >> 14) & 1);
    crc = (crc << 1) & 0x7fff;
    if (nx) crc ^= 0x4599;
  }
  return crc;
}

export function encode(text: string, proto: Proto, stuffWord = 'stuff'): Wave {
  let bytes = Array.from(new TextEncoder().encode(text || ' '));
  bytes = bytes.slice(0, proto === 'i2c' ? 6 : 8);
  const hexes = bytes.map((b) => hx(b)).join(' ');
  const labels: Label[] = [];

  if (proto === 'uart') {
    const lv = [1, 1];
    const marks: { s: number; b: number }[] = [];
    for (const b of bytes) {
      const s = lv.length;
      lv.push(0);
      for (let i = 0; i < 8; i++) lv.push((b >> i) & 1);
      lv.push(1);
      marks.push({ s, b });
    }
    lv.push(1, 1);
    const w = W / lv.length;
    for (const m of marks) labels.push({ x: X0 + (m.s + 5) * w, top: ch(m.b), bottom: hx(m.b) });
    return { p1: step(lv.map((v, i) => ({ x: X0 + i * w, v })), 40, 110), p2: '', labels, foot: `${hexes}  →  '${text}'` };
  }

  if (proto === 'i2c') {
    const w = W / (4 + 9 * (bytes.length + 1));
    let x = X0;
    const sda: Seg[] = [{ x, v: 1 }], scl: Seg[] = [{ x, v: 1 }];
    x += w; sda.push({ x: x + w / 2, v: 0 }); x += w; // START: SCL yüksekken SDA düşer
    const bit = (v: number) => { scl.push({ x, v: 0 }); sda.push({ x: x + w * 0.12, v }); scl.push({ x: x + w / 2, v: 1 }); x += w; };
    const byte = (b: number) => { const s = x; for (let i = 7; i >= 0; i--) bit((b >> i) & 1); bit(0); return s; };
    labels.push({ x: byte(0x78) + 4.5 * w, top: 'ADR', bottom: '0x3C W' });
    for (const b of bytes) labels.push({ x: byte(b) + 4.5 * w, top: ch(b), bottom: hx(b) });
    scl.push({ x, v: 0 }); sda.push({ x, v: 0 }); scl.push({ x: x + w / 4, v: 1 }); sda.push({ x: x + w * 0.75, v: 1 }); // STOP
    return { p1: step(sda, 30, 82), p2: step(scl, 132, 184), labels, foot: `S 0x78 A ${bytes.map((b) => hx(b) + ' A').join(' ')} P` };
  }

  // CAN
  const raw: { v: number; f: string }[] = [];
  const push = (v: number, f: string) => raw.push({ v, f });
  push(0, 'SOF');
  for (let i = 10; i >= 0; i--) push((0x123 >> i) & 1, 'ID');
  push(0, 'CTL'); push(0, 'CTL'); push(0, 'CTL'); // RTR, IDE, r0
  for (let i = 3; i >= 0; i--) push((bytes.length >> i) & 1, 'CTL');
  bytes.forEach((b, k) => { for (let i = 7; i >= 0; i--) push((b >> i) & 1, 'D' + k); });
  const crc = crc15(raw.map((r) => r.v));
  for (let i = 14; i >= 0; i--) push((crc >> i) & 1, 'CRC');
  const st: { v: number; f: string }[] = [{ v: 1, f: 'IDLE' }, { v: 1, f: 'IDLE' }];
  let run = 0, last = -1, stuffed = 0;
  for (const r of raw) {
    st.push(r);
    if (r.v === last) run++; else { run = 1; last = r.v; }
    if (run === 5) { const sv = 1 - r.v; st.push({ v: sv, f: 'STUFF' }); stuffed++; last = sv; run = 1; }
  }
  const tail: [number, string][] = [[1, 'DEL'], [0, 'ACK'], [1, 'DEL'], [1, 'EOF'], [1, 'EOF'], [1, 'EOF'], [1, 'EOF'], [1, 'EOF'], [1, 'EOF'], [1, 'EOF'], [1, 'IDLE']];
  for (const [v, f] of tail) st.push({ v, f });
  const w = W / st.length;
  const span: Record<string, [number, number]> = {};
  st.forEach((r, i) => { if (r.f === 'STUFF' || r.f === 'IDLE') return; if (!span[r.f]) span[r.f] = [i, i]; else span[r.f][1] = i; });
  const mid = (f: string) => X0 + ((span[f][0] + span[f][1] + 1) / 2) * w;
  labels.push({ x: mid('ID'), top: 'ID', bottom: '0x123' }, { x: mid('CTL'), top: 'DLC', bottom: String(bytes.length) });
  bytes.forEach((b, k) => labels.push({ x: mid('D' + k), top: ch(b), bottom: hx(b) }));
  labels.push({ x: mid('CRC'), top: 'CRC', bottom: hx(crc, 4) }, { x: mid('EOF'), top: 'EOF', bottom: '' });
  return {
    p1: step(st.map((r, i) => ({ x: X0 + i * w, v: r.v })), 40, 110), p2: '', labels,
    foot: `ID 0x123 · DLC ${bytes.length} · DATA ${hexes} · CRC-15 ${hx(crc, 4)} · ${stuffed} ${stuffWord}`,
  };
}
