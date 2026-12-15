import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

const byId: Record<string, ImageMetadata> = {};
for (const [path, mod] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace('.jpg', '');
  const id = name.split('-').slice(0, 2).join('-'); // e.g. "health-09"
  byId[id] = mod.default;
  byId[name] = mod.default;
}

export function photo(id: string): ImageMetadata {
  const img = byId[id];
  if (!img) throw new Error(`Photo not found: ${id}`);
  return img;
}
