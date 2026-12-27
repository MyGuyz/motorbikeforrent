// คำนวณการเช่าและสร้างข้อความจอง ไม่ผูกกับหน้าเว็บ เพื่อให้ระบบจองออนไลน์ในอนาคตใช้ต่อได้

export type Lang = 'th' | 'en';
export type PickupPoint = 'shop' | 'train' | 'bus';

/** วันที่ (YYYY-MM-DD) และเวลา (HH:MM) ตามเวลาประเทศไทย */
export interface LocalDateTime {
  date: string;
  time: string;
}

export interface OpeningHours {
  open: string;
  close: string;
}

export type BookingError =
  | 'missing-start'
  | 'missing-end'
  | 'start-in-past'
  | 'end-before-start'
  | 'start-outside-hours'
  | 'end-outside-hours';

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const BANGKOK_OFFSET = 7 * HOUR;

/** แปลงเวลาไทยเป็น timestamp จริง (ไทยใช้ UTC+7 ตลอดปี) ถ้ารูปแบบหรือวันที่ผิดจะได้ NaN */
export function toTimestamp({ date, time }: LocalDateTime): number {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const t = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!d || !t) return NaN;
  const utc = Date.UTC(+d[1]!, +d[2]! - 1, +d[3]!, +t[1]!, +t[2]!);
  // Date.UTC เลื่อน 31 ก.พ. ไปเป็นเดือนมีนาคมเอง จึงต้องเช็กย้อนกลับ
  if (new Date(utc).toISOString().slice(0, 10) !== date) return NaN;
  return utc - BANGKOK_OFFSET;
}

/** วันที่ในประเทศไทย นับจาก now ไปอีก offsetDays วัน */
export function bangkokDate(now: number, offsetDays = 0): string {
  return new Date(now + BANGKOK_OFFSET + offsetDays * DAY).toISOString().slice(0, 10);
}

/** นับทุก 24 ชั่วโมง เศษปัดขึ้นเป็นอีกวัน */
export function rentalDays(start: LocalDateTime, end: LocalDateTime): number {
  const ms = toTimestamp(end) - toTimestamp(start);
  return ms > 0 ? Math.ceil(ms / DAY) : 0;
}

export function validate(
  start: LocalDateTime,
  end: LocalDateTime,
  hours: OpeningHours,
  now: number,
): BookingError | null {
  const s = toTimestamp(start);
  const e = toTimestamp(end);
  if (Number.isNaN(s)) return 'missing-start';
  if (start.time < hours.open || start.time > hours.close) return 'start-outside-hours';
  if (s < now) return 'start-in-past';
  if (Number.isNaN(e)) return 'missing-end';
  if (end.time < hours.open || end.time > hours.close) return 'end-outside-hours';
  if (e <= s) return 'end-before-start';
  return null;
}

/** ตัวเลือกเวลาทุก 30 นาที ตั้งแต่เปิดจนปิดร้าน */
export function timeSlots({ open, close }: OpeningHours): string[] {
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const slots: string[] = [];
  for (let m = toMin(open); m <= toMin(close); m += 30) {
    slots.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
  }
  return slots;
}

export function formatDate(date: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH' : 'en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export interface BookingRequest {
  bikeName: string;
  pricePerDay: number;
  start: LocalDateTime;
  end: LocalDateTime;
  pickup: PickupPoint;
  name: string;
  phone: string;
}

const pickupTh: Record<PickupPoint, string> = {
  shop: 'ไปที่ร้านเอง',
  train: 'ให้ไปรับที่สถานีรถไฟ',
  bus: 'ให้ไปรับที่ขนส่ง',
};
const pickupEn: Record<PickupPoint, string> = {
  shop: 'I will come to the shop',
  train: 'Pick me up at the railway station',
  bus: 'Pick me up at the bus terminal',
};

/** ข้อความอังกฤษมีหัวข้อไทยกำกับ เพื่อให้ร้านอ่านได้ทันที */
export function buildMessage(r: BookingRequest, lang: Lang): string {
  const days = rentalDays(r.start, r.end);
  const total = (days * r.pricePerDay).toLocaleString('en-US');
  const at = (d: LocalDateTime) => `${formatDate(d.date, lang)} ${d.time}`;
  const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
  if (lang === 'th') {
    return [
      'ขอจองรถเช่า',
      `รุ่น: ${r.bikeName}`,
      `รับรถ: ${at(r.start)} น.`,
      `คืนรถ: ${at(r.end)} น.`,
      `รวม: ${days} วัน ประมาณ ${total} บาท`,
      `การเดินทาง: ${pickupTh[r.pickup]}`,
      `ชื่อ: ${oneLine(r.name)}`,
      `โทร: ${oneLine(r.phone)}`,
    ].join('\n');
  }
  return [
    'Hello, I would like to book a motorbike (ขอจองรถ)',
    `Model (รุ่น): ${r.bikeName}`,
    `Collect (รับรถ): ${at(r.start)}`,
    `Return (คืนรถ): ${at(r.end)}`,
    `Total (รวม): ${days} ${days === 1 ? 'day' : 'days'}, about ${total} baht`,
    `Getting there (การเดินทาง): ${pickupEn[r.pickup]} (${pickupTh[r.pickup]})`,
    `Name (ชื่อ): ${oneLine(r.name)}`,
    `Phone (โทร): ${oneLine(r.phone)}`,
  ].join('\n');
}
