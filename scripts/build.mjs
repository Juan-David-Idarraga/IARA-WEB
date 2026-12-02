import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = path.join(root, 'dist');
await mkdir(output, { recursive: true });
await cp(path.join(root, 'public'), output, { recursive: true });
await cp(path.join(root, 'src'), path.join(output, 'src'), { recursive: true });
await writeFile(path.join(output, 'index.html'), await readFile(path.join(root, 'index.html')));
console.log('IARA · Home compilada en dist/');
