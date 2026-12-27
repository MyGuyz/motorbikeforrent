import { defineConfig } from 'astro/config';

// ตั้งค่า SITE_URL (เช่น https://example.com) ตอน build เพื่อให้ลิงก์ canonical,
// hreflang และรูปตัวอย่างตอนแชร์ใช้ที่อยู่เต็มของเว็บจริง
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'always',
});
