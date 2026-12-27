// ข้อมูลร้านและรถทั้งหมดอยู่ในไฟล์นี้ แก้ราคา เพิ่มรุ่น หรือเปลี่ยนเบอร์ได้ที่นี่ที่เดียว

export type BikeShape = 'sport' | 'classic' | 'maxi' | 'family';

export interface Bike {
  /** รหัสรถ ใช้ตั้งชื่อไฟล์รูปด้วย เช่น click-125 → src/assets/bikes/click-125.jpg */
  id: string;
  name: string;
  /** ราคาต่อ 24 ชั่วโมง (บาท) */
  price: number;
  cc?: number;
  abs?: boolean;
  /** ทรงและสีของภาพวาด ใช้เฉพาะตอนที่ยังไม่มีรูปจริง */
  shape: BikeShape;
  color: string;
}

export const bikes: Bike[] = [
  { id: 'click-125', name: 'Honda Click 125', price: 350, cc: 125, shape: 'sport', color: '#c9302c' },
  { id: 'wave-110i', name: 'Honda Wave 110i', price: 350, cc: 110, shape: 'family', color: '#1f5fa8' },
  { id: 'scoopy-i-110', name: 'Honda Scoopy i 110', price: 350, cc: 110, shape: 'classic', color: '#e58fa0' },
  { id: 'fazzio-125', name: 'Yamaha Fazzio 125', price: 350, cc: 125, shape: 'classic', color: '#6fb7a8' },
  { id: 'lead-125', name: 'Honda Lead 125', price: 400, cc: 125, shape: 'sport', color: '#7b8794' },
  { id: 'giorno-125', name: 'Honda Giorno 125', price: 400, cc: 125, shape: 'classic', color: '#e9e2cf' },
  { id: 'grand-filano-125', name: 'Yamaha Grand Filano 125', price: 400, cc: 125, shape: 'classic', color: '#35507a' },
  { id: 'click-160-abs', name: 'Honda Click 160 ABS', price: 500, cc: 160, abs: true, shape: 'sport', color: '#2f343b' },
  { id: 'pcx-160-abs', name: 'Honda PCX 160 ABS', price: 600, cc: 160, abs: true, shape: 'maxi', color: '#a9b4be' },
  { id: 'aerox-sp', name: 'Yamaha Aerox SP', price: 600, shape: 'maxi', color: '#2450a4' },
];

export const shop = {
  nameTh: 'ต่อรถเช่ากาญจนบุรี',
  nameEn: 'TOR Bike Rental',
  phoneDisplay: '062-416-4299',
  phoneTel: '+66624164299',
  /** เวลาเปิด–ปิดทุกวัน รูปแบบ HH:MM */
  open: '08:00',
  close: '18:00',
  lat: 14.0324411,
  lng: 99.5230057,
  /** แชทที่รับข้อความจอง */
  chatUrl: 'https://m.me/chinpong',
  facebookChatProfile: 'https://www.facebook.com/chinpong',
  facebookPage: 'https://www.facebook.com/torcarrental/',
  tiktok: 'https://www.tiktok.com/@.tor_motobike_rental_',
  mapsPlace:
    'https://www.google.com/maps/place/%E0%B8%95%E0%B9%88%E0%B8%AD%E0%B8%A3%E0%B8%96%E0%B9%80%E0%B8%8A%E0%B9%88%E0%B8%B2%E0%B8%81%E0%B8%B2%E0%B8%8D%E0%B8%88%E0%B8%99%E0%B8%9A%E0%B8%B8%E0%B8%A3%E0%B8%B5+TOR+BIKE+RENTAL/@14.0329056,99.5226114,19z/data=!4m6!3m5!1s0x30e37524c4a5cb73:0xdf3e5e63df68945e!8m2!3d14.0324411!4d99.5230057!16s%2Fg%2F11w903lnsv',
  mapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=14.0324411,99.5230057',
} as const;

export const minPrice = Math.min(...bikes.map((b) => b.price));
export const maxPrice = Math.max(...bikes.map((b) => b.price));
