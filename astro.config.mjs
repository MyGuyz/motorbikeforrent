import { defineConfig } from 'astro/config';

// ที่อยู่เว็บจริง ใช้กับลิงก์ canonical, hreflang และรูปตัวอย่างตอนแชร์
// ถ้าเปลี่ยนไปใช้โดเมนของร้าน ให้แก้ตรงนี้ หรือตั้งตัวแปร SITE_URL ตอน build
const SITE_URL = process.env.SITE_URL || 'https://motorbikeforrent.natthakorn-1412.workers.dev';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
});
