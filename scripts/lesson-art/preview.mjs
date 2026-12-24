// Every drawing of one file on one page, before it is planned: node scripts/lesson-art/preview.mjs <drawings file> <ground> <page.html>
import { writeFileSync } from 'node:fs';
import { picture } from './kit.mjs';
const [file, ground, page] = process.argv.slice(2);
const set = Object.values(await import(`./${file}`)).find((value) => typeof value === 'object');
writeFileSync(page, `<meta charset=utf8><body style="margin:0;display:flex;flex-wrap:wrap;font:11px Segoe UI;gap:4px;background:#f4f5f7">${Object.entries(set).map(([name, draw]) => { const src = `data:image/svg+xml;base64,${Buffer.from(picture(ground, draw)).toString('base64')}`; return `<div style="text-align:center;width:128px"><img src="${src}" width=108 style="border-radius:30px"><img src="${src}" width=30 style="border-radius:8px;margin-left:-24px;outline:2px solid #fff"><br>${name}</div>`; }).join('')}`);
