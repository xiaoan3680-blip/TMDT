const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const DATA_DIR = path.join(process.cwd(), 'data');
const SEED_DIR = path.join(process.cwd(), 'data.seed');

async function ensureDir(p) { try { await fsp.mkdir(p, { recursive: true }); } catch {} }
async function run() {
  await ensureDir(DATA_DIR);
  try {
    const names = await fsp.readdir(SEED_DIR);
    let copied = 0;
    for (const name of names) {
      const src = path.join(SEED_DIR, name);
      const dst = path.join(DATA_DIR, name);
      try { await fsp.access(dst, fs.constants.F_OK); }
      catch { await fsp.copyFile(src, dst); copied++; }
    }
    console.log(`[seed-data] done, copied: ${copied}`);
  } catch (e) {
    console.warn("[seed-data] skip:", e.message);
  }
}
run().catch(e => { console.error("[seed-data] err:", e); process.exit(0); });
