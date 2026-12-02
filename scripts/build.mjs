import { cp, mkdir, readFile, writeFile, lstat, rm, realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { folderImages } from './folder-images.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = path.join(root, 'dist');
// public/ es la única fuente de recursos. Rechazar una salida redirigida fuera del proyecto.
if (path.relative(root, output) !== 'dist') throw new Error('Ruta de salida insegura.');
const outputInfo = await lstat(output).catch(error => { if (error.code !== 'ENOENT') throw error; });
if (outputInfo) {
  if (outputInfo.isSymbolicLink() || await realpath(output) !== path.join(await realpath(root), 'dist')) throw new Error('dist/ debe ser un directorio local del proyecto.');
  await rm(output, { recursive: true, force: true });
}
await mkdir(output, { recursive: true });
await cp(path.join(root, 'public'), output, { recursive: true });
await cp(path.join(root, 'src'), path.join(output, 'src'), { recursive: true });
await writeFile(path.join(output, 'index.html'), await readFile(path.join(root, 'index.html')));
const folders = await folderImages(path.join(root, 'public'));
await writeFile(path.join(output, 'images/folders.json'), JSON.stringify(folders, null, 2));
console.log('IARA · Home compilada en dist/');
console.log(`Láminas: Isamara ${folders.isamara.length} · Sofía ${folders.sofia.length}`);
