// Mira and the Tide Lantern — hand-in program for make.fun.
// Copies game/ and screenshots/ from this repository to the output
// directory and writes /output/dossier.json with buildDossier from
// vendor/makefun-game.ts. Node 22, standard library only.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

// The repository root is the directory this file lives in, resolved
// from its own URL — never from the process working directory.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader gives us a writable /output; anywhere else the caller
// may point at a directory with MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  const to = join(outputDir, name);
  if (!existsSync(from)) {
    throw new Error(`main.ts: ${name}/ is missing from the repository`);
  }
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

// The dossier is built from the output directory itself, so it always
// describes exactly what was handed in. The caps are the bounty's own:
// at most 160 KiB of source text, 4 screenshots of at most 256 KiB
// each, game/ at most 993 entries and 48 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`wrote ${outputDir}/dossier.json (${dossier.length} bytes)`);

// A last self-check before the grader sees it: the three things the
// gate reads first must all be there, and the dossier must describe
// the game that was just copied, not a stale one.
const indexHtml = join(outputDir, 'game', 'index.html');
const dossierPath = join(outputDir, 'dossier.json');
for (const required of [indexHtml, dossierPath, join(outputDir, 'screenshots')]) {
  if (!existsSync(required)) {
    throw new Error(`main.ts: ${required} is missing from ${outputDir}`);
  }
}
console.log(`game/index.html: ${statSync(indexHtml).size} bytes`);
console.log(`dossier.json: ${statSync(dossierPath).size} bytes`);
