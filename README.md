# เว็บไซต์ต่อรถเช่ากาญจนบุรี (TOR Bike Rental)

เว็บแสดงรถ ราคา เงื่อนไข ที่ตั้ง และฟอร์มสร้างข้อความจอง มีภาษาไทย (`/`) และอังกฤษ (`/en/`)

## แก้ข้อมูลร้าน

| อยากแก้ | ไฟล์ |
|---|---|
| ราคา รุ่นรถ เบอร์โทร ลิงก์ เวลาเปิด–ปิดในฟอร์ม | `src/data/shop.ts` |
| ข้อความภาษาไทย | `src/i18n/th.ts` |
| ข้อความภาษาอังกฤษ | `src/i18n/en.ts` |
| รูปตัวอย่างตอนแชร์ลิงก์ | `public/og.png` (1200 × 630) |

เวลาเปิด–ปิด ราคา 350 บาท และจำนวนรุ่น มีเขียนอยู่ในข้อความของสองไฟล์ภาษาด้วย ถ้าเปลี่ยนต้องแก้ให้ตรงกัน ส่วนรูป `public/og.png` มีราคาและเบอร์โทรอยู่ในภาพ
ปุ่มกรองราคา (350 / 400 / 500–600) อยู่ใน `src/components/Bikes.astro`

## ใส่รูปจริง

วางรูปใน `src/assets/bikes/` ตั้งชื่อตามรหัสรถ เว็บจะใช้แทนภาพวาดและย่อขนาดให้เอง (ใช้ได้ทั้ง jpg, png, webp) แนะนำรูปแนวนอนสัดส่วนประมาณ 16:10

`click-125` `wave-110i` `scoopy-i-110` `fazzio-125` `lead-125` `giorno-125` `grand-filano-125` `click-160-abs` `pcx-160-abs` `aerox-sp`

ตัวอย่าง: `src/assets/bikes/click-125.jpg`

รูปหน้าร้านวางเป็น `src/assets/shop.jpg` จะแสดงเหนือแผนที่

## นำขึ้น Cloudflare

1. ใน Cloudflare เปิด **Workers & Pages** แล้วสร้างโปรเจกต์ใหม่โดยเชื่อมกับ repo นี้บน GitHub
2. Build command: `npm run build` และ Deploy command: `npx wrangler deploy`
3. เลือก production branch เป็น `main` และชื่อโปรเจกต์ต้องตรงกับ `name` ใน `wrangler.jsonc` (ตอนนี้คือ `motorbikeforrent`)

เว็บจริง: https://motorbikeforrent.natthakorn-1412.workers.dev ถ้าเปลี่ยนไปใช้โดเมนของร้าน ให้แก้ที่อยู่ใน `astro.config.mjs`

หลังจากนั้นทุกครั้งที่แก้ไฟล์ใน branch ที่เลือกไว้ เว็บจะอัปเดตเอง

## สำหรับนักพัฒนา

```bash
npm install
npm run dev
npm test
npm run check
npm run build
```

`src/lib/booking.ts` คำนวณวันเช่า ราคา ตรวจวันเวลา และสร้างข้อความ โดยไม่ผูกกับหน้าเว็บ ระบบจองออนไลน์ในอนาคตเรียกใช้ต่อได้
