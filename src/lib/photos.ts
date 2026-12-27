import type { ImageMetadata } from 'astro';

// วางรูปในโฟลเดอร์ src/assets แล้วเว็บจะใช้แทนภาพวาดเอง
const bikeFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/bikes/*.{jpg,jpeg,png,webp}', { eager: true });
const shopFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/shop.{jpg,jpeg,png,webp}', { eager: true });

export function bikePhoto(id: string): ImageMetadata | undefined {
  const key = Object.keys(bikeFiles).find((path) => path.split('/').pop()!.replace(/\.\w+$/, '') === id);
  return key ? bikeFiles[key]!.default : undefined;
}

export const shopPhoto: ImageMetadata | undefined = Object.values(shopFiles)[0]?.default;
