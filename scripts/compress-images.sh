#!/bin/bash
# Compress new/uncompressed images in public/images/
# Usage: npm run compress-images
#
# What it does:
#   1. Resizes images wider than 1400px
#   2. Compresses with mozjpeg at quality 80
#   3. Skips images already under 200KB (likely already compressed)
#
# Requires: npm install sharp --save-dev

node -e "
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'public', 'images');
const SKIP_UNDER = 200 * 1024; // skip files already under 200KB

function findImages(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...findImages(full));
    else if (/\.(jpe?g|png)$/i.test(entry.name)) files.push(full);
  }
  return files;
}

async function run() {
  const files = findImages(imgDir);
  let compressed = 0, skipped = 0, savedTotal = 0;

  for (const f of files) {
    const before = fs.statSync(f).size;
    if (before < SKIP_UNDER) { skipped++; continue; }

    const buf = await sharp(f)
      .resize({ width: 1400, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();

    if (buf.length < before) {
      fs.writeFileSync(f, buf);
      const saved = before - buf.length;
      savedTotal += saved;
      compressed++;
      console.log(path.relative(imgDir, f) + ': ' + (before/1024).toFixed(0) + 'KB → ' + (buf.length/1024).toFixed(0) + 'KB (-' + ((1 - buf.length/before) * 100).toFixed(0) + '%)');
    }
  }

  console.log('\n' + compressed + ' compressed, ' + skipped + ' skipped (already small)');
  if (savedTotal > 0) console.log('Saved: ' + (savedTotal/1048576).toFixed(1) + 'MB');
}

run().catch(console.error);
"
