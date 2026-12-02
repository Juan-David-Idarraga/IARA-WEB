import { readdir } from 'node:fs/promises';
import path from 'node:path';

// Una sola fuente para desarrollo y build: archivos reales, sin sondeos HTTP 404.
export async function folderImages(publicDirectory) {
  const manifest = {};
  for (const folder of ['isamara', 'sofia']) {
    let entries;
    try { entries = await readdir(path.join(publicDirectory, 'images', folder), { withFileTypes: true }); }
    catch (error) { if (error.code !== 'ENOENT') throw error; entries = []; }
    const candidates = entries.filter(entry => entry.isFile()).map(entry => {
      const match = /^imagen ?([1-9]|1[0-5])\.(jpg|jpeg|png|webp)$/i.exec(entry.name);
      return match ? { name: entry.name, number: Number(match[1]) } : null;
    }).filter(Boolean).sort((a, b) => a.number - b.number || a.name.localeCompare(b.name, 'en', { sensitivity: 'variant' }));
    const numbers = new Set();
    manifest[folder] = candidates.filter(file => {
      if (numbers.has(file.number)) return false;
      numbers.add(file.number);
      return true;
    }).map(file => `/images/${folder}/${encodeURIComponent(file.name)}`);
  }
  return manifest;
}
