// DealPulse: Real Black Friday Deal Finder
// Entrypoint for make.fun competition: black-friday-deal-finder-01

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// Grader caps and constraints
const DOSSIER_TEXT_CAP = 163_840;
const SCREENSHOT_CAPS = { max: 4, max_bytes: 262_144 };
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16_777_216;

function getCliArg(name: string, fallback: string): string {
  const flag = `--${name}`;
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && idx + 1 < process.argv.length) return process.argv[idx + 1]!;
  const prefix = `${flag}=`;
  const match = process.argv.find((a) => a.startsWith(prefix));
  return match !== undefined ? match.slice(prefix.length) : fallback;
}

const outputPath = getCliArg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Ensure output directories
mkdirSync(outputPath, { recursive: true });

function copyDirectory(sourceDir: string, destDir: string): number {
  if (!existsSync(sourceDir)) return 0;
  mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const item of readdirSync(sourceDir)) {
    if (item.startsWith('.')) continue;
    const src = join(sourceDir, item);
    const dest = join(destDir, item);
    const stat = statSync(src);
    if (stat.isDirectory()) {
      count += copyDirectory(src, dest);
    } else if (stat.isFile()) {
      cpSync(src, dest);
      count++;
    }
  }
  return count;
}

const appFilesCount = copyDirectory(join(__dirname, 'app'), join(outputPath, 'app'));
const shotFilesCount = copyDirectory(join(__dirname, 'screenshots'), join(outputPath, 'screenshots'));

if (shotFilesCount < 3) {
  process.stderr.write(`[deal-pulse] Error: expected at least 3 screenshots, found ${shotFilesCount}\n`);
  process.exit(1);
}

// Generate dossier for judge
const dossierBytes = buildDossier(outputPath, {
  text_max_bytes: DOSSIER_TEXT_CAP,
  screenshots: SCREENSHOT_CAPS,
  app_max_files: APP_MAX_FILES,
  app_max_bytes: APP_MAX_BYTES,
});

writeFileSync(join(outputPath, 'dossier.json'), dossierBytes);

process.stdout.write(
  `[deal-pulse] Packaged ${appFilesCount} app files and ${shotFilesCount} screenshots to ${outputPath}\n` +
    `[deal-pulse] Verified dossier.json generated (${dossierBytes.length} bytes)\n`,
);
