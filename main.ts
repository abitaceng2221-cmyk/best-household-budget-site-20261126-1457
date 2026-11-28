// Entry for make.fun bounty "Make the best household budget site"
// (best-household-budget-site-20261126-1457). Node 22, standard library only.
//
// The site is the plain static files in app/ beside this file. This program
// hands it in: it copies app/ and screenshots/ to the output directory and
// writes /output/dossier.json with buildDossier from the vendored make.fun
// library (vendor/makefun-frontend.ts), which the scorer requires to match
// byte for byte. Two runs write identical bytes: the copy is byte for byte
// and buildDossier is deterministic over the same files.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  // Confirm the handover landed whole: the dossier must be non-empty.
  if (dossier.length === 0) throw new Error('buildDossier wrote an empty dossier');
  console.log('main.ts: wrote dossier.json (' + dossier.length + ' bytes) to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: no dossier.json written: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
