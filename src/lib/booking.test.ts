import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bangkokDate, buildMessage, rentalDays, timeSlots, toTimestamp, validate } from './booking.ts';

const at = (date: string, time: string) => ({ date, time });
const hours = { open: '08:00', close: '18:00' };
const now = Date.parse('2027-01-10T10:00:00+07:00');

test('24 ชั่วโมงพอดีคิด 1 วัน และเศษปัดขึ้น', () => {
  assert.equal(rentalDays(at('2027-01-11', '09:00'), at('2027-01-12', '09:00')), 1);
  assert.equal(rentalDays(at('2027-01-11', '09:00'), at('2027-01-12', '10:00')), 2);
  assert.equal(rentalDays(at('2027-01-11', '09:00'), at('2027-01-11', '12:00')), 1);
});

test('ข้ามเดือน ข้ามปี และปีอธิกสุรทิน', () => {
  assert.equal(rentalDays(at('2027-01-30', '09:00'), at('2027-02-02', '09:00')), 3);
  assert.equal(rentalDays(at('2026-12-31', '09:00'), at('2027-01-01', '09:00')), 1);
  assert.equal(rentalDays(at('2028-02-28', '09:00'), at('2028-03-01', '09:00')), 2);
});

test('คืนก่อนหรือพร้อมรับ ไม่นับวันและแจ้งข้อผิดพลาด', () => {
  assert.equal(rentalDays(at('2027-01-12', '09:00'), at('2027-01-11', '09:00')), 0);
  assert.equal(validate(at('2027-01-12', '09:00'), at('2027-01-12', '09:00'), hours, now), 'end-before-start');
  assert.equal(validate(at('2027-01-12', '09:00'), at('2027-01-11', '09:00'), hours, now), 'end-before-start');
});

test('เวลานอกร้านเปิดใช้ไม่ได้ แต่เวลาเปิดและปิดพอดีใช้ได้', () => {
  assert.equal(validate(at('2027-01-11', '07:30'), at('2027-01-12', '09:00'), hours, now), 'start-outside-hours');
  assert.equal(validate(at('2027-01-11', '09:00'), at('2027-01-12', '18:30'), hours, now), 'end-outside-hours');
  assert.equal(validate(at('2027-01-11', '08:00'), at('2027-01-12', '18:00'), hours, now), null);
});

test('เทียบเวลาปัจจุบันตามเวลาไทย', () => {
  assert.equal(validate(at('2027-01-10', '09:30'), at('2027-01-11', '09:30'), hours, now), 'start-in-past');
  assert.equal(validate(at('2027-01-10', '10:30'), at('2027-01-11', '09:30'), hours, now), null);
  assert.equal(bangkokDate(Date.parse('2027-01-10T18:00:00Z')), '2027-01-11');
  assert.equal(bangkokDate(now, 1), '2027-01-11');
});

test('วันที่ว่างหรือไม่มีจริง', () => {
  assert.ok(Number.isNaN(toTimestamp(at('2027-02-31', '09:00'))));
  assert.equal(validate(at('', '09:00'), at('2027-01-12', '09:00'), hours, now), 'missing-start');
  assert.equal(validate(at('2027-01-11', '09:00'), at('', '09:00'), hours, now), 'missing-end');
});

test('ช่วงเวลาทุก 30 นาที', () => {
  const s = timeSlots(hours);
  assert.equal(s[0], '08:00');
  assert.equal(s.at(-1), '18:00');
  assert.equal(s.length, 21);
});

test('ข้อความจองมีข้อมูลครบทั้งสองภาษา', () => {
  const r = {
    bikeName: 'Honda PCX 160 ABS',
    pricePerDay: 600,
    start: at('2027-01-11', '09:00'),
    end: at('2027-01-13', '10:00'),
    pickup: 'train' as const,
    name: ' สมชาย\nใจดี ',
    phone: '0812345678',
  };
  const th = buildMessage(r, 'th');
  assert.match(th, /3 วัน ประมาณ 1,800 บาท/);
  assert.match(th, /ชื่อ: สมชาย ใจดี\n/);
  assert.match(th, /สถานีรถไฟ/);
  const en = buildMessage(r, 'en');
  assert.match(en, /3 days, about 1,800 baht/);
  assert.match(en, /ให้ไปรับที่สถานีรถไฟ/);
});
