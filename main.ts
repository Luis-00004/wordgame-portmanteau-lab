// Portmanteau Lab — the hand-in program (Node 22, standard library only). It copies
// game/ and screenshots/ from beside this file to /output and writes /output/dossier.json
// with the vendored make.fun library, so the gate scorer can check the entry byte for
// byte. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (reference/gate.json): game/ holds at most 993 files and
// directories and 48 MiB, screenshots/ at most 4 images of 256 KiB, the dossier at most
// 1.5 MiB and its source text at most 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function countTree(root: string): { entries: number; bytes: number } {
  let entries = 0;
  let bytes = 0;
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      entries += 1;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile()) bytes += statSync(path).size;
      else throw new Error(`game/${path} is not a plain file or directory`);
    }
  };
  walk(root);
  return { entries, bytes };
}

// A quick local pre-flight so a broken hand-in fails here with a plain message,
// before buildDossier refuses it in the grader's container.
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');
const tree = countTree(gameDir);
if (tree.entries > caps.game_max_files) {
  throw new Error(`game/ has ${tree.entries} files and directories (max ${caps.game_max_files})`);
}
if (tree.bytes > caps.game_max_bytes) {
  throw new Error(`game/ is ${tree.bytes} bytes (max ${caps.game_max_bytes})`);
}
if (!existsSync(join(gameDir, 'index.html'))) throw new Error('game/index.html is missing');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => !name.startsWith('.'))
  : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ holds ${shots.length} images (need 3 or 4)`);
}

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
