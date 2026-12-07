import fs from 'node:fs';
import path from 'node:path';

// The line is the single quoted line of README.md: a GPS joke in one line.
function readLine(markdown: string): string {
  const quoted = markdown.split(/\r?\n/).filter((line) => line.startsWith('> '));
  if (quoted.length !== 1) throw new Error('README.md must hold exactly one quoted line');
  return quoted[0].slice(2).trim();
}

const root = import.meta.dirname;
const line = readLine(fs.readFileSync(path.join(root, 'README.md'), 'utf8'));
console.log(line);

const out = process.env.MAKEFUN_OUTPUT_DIR;
if (out) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'entry.txt'), line + '\n');
  fs.copyFileSync(path.join(root, 'README.md'), path.join(out, 'README.md'));
  fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
  fs.writeFileSync(path.join(out, 'dossier.json'), JSON.stringify({ entry: line }, null, 2) + '\n');
}
