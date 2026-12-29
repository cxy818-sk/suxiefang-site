import { build } from 'esbuild';
import { readFile, writeFile, rm, mkdir, copyFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  outdir: 'dist',
  entryNames: 'app',
  assetNames: 'assets/[name]-[hash]',
  chunkNames: 'assets/chunk-[hash]',
  format: 'esm',
  target: ['es2020'],
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  loader: { '.woff2': 'file', '.png': 'file', '.webp': 'file', '.mp4': 'file', '.mp3': 'file' },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
});

const sourceHtml = await readFile('index.html', 'utf8');
const builtHtml = sourceHtml
  .replace('    <script type="module" src="/src/main.jsx"></script>', '    <link rel="stylesheet" href="./app.css" />\n    <script type="module" src="./app.js"></script>');
await writeFile('dist/index.html', builtHtml);
await copyFile('CREDITS.md', 'dist/CREDITS.txt');
console.log('Built dist/index.html');
