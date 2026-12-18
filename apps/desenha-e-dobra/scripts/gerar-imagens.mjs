#!/usr/bin/env node
// Gera as imagens dos tutoriais com a API de imagens da OpenAI e monta o data.js do app.
//
// A chave fica só aqui no script (variável OPENAI_API_KEY); o app publicado
// usa apenas as imagens salvas em images/, então nada de chave no site.
//
// Uso:
//   OPENAI_API_KEY=sk-... node scripts/gerar-imagens.mjs              # gera o que falta
//   node scripts/gerar-imagens.mjs --only=pikachu,charmander           # só alguns
//   node scripts/gerar-imagens.mjs --force --only=pikachu              # refaz
//   node scripts/gerar-imagens.mjs --dry                               # mostra os prompts, sem gastar nada
//   node scripts/gerar-imagens.mjs --so-dados                          # só remonta o data.js
//
// Variáveis opcionais: OPENAI_IMAGE_MODEL (padrão gpt-image-1), OPENAI_IMAGE_QUALITY
// (low | medium | high, padrão medium), OPENAI_BASE_URL.

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, TUTORIALS, STYLE_DRAW, STYLE_COLOR, STYLE_ORIGAMI } from './roteiros.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = join(ROOT, 'images');
const BASE = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
const MODEL = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1';
const QUALITY = process.env.OPENAI_IMAGE_QUALITY || 'medium';
const COLOR_TEXT = 'Muito bem! Agora pinte com as cores que você quiser. Essas são só uma ideia!';

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const [k, v] = a.replace(/^--/, '').split('=');
  return [k, v ?? true];
}));
const only = args.only ? new Set(String(args.only).split(',')) : null;

const exists = p => access(p).then(() => true, () => false);
const imgPath = (id, n) => join(IMG_DIR, id, `${n}.webp`);
const imgUrl = (id, n) => `images/${id}/${n}.webp`;

// Lista de imagens de um tutorial: passos + (nos desenhos) a versão colorida no final.
function plan(t) {
  const items = t.steps.map((s, i) => ({ n: i + 1, text: s.text, prompt: promptFor(t, i) }));
  if (t.kind === 'draw') {
    items.push({ n: t.steps.length + 1, text: COLOR_TEXT, prompt: `${STYLE_COLOR} The finished drawing of ${t.subject}.`, color: true });
  }
  return items;
}

function promptFor(t, i) {
  const s = t.steps[i];
  if (t.kind === 'origami') {
    return `${STYLE_ORIGAMI} Folding a ${t.subject}, step ${i + 1} of ${t.steps.length}. ${s.prompt}` +
      (i > 0 ? ' Keep exactly the same paper colors, line style and framing as the reference image.' : '');
  }
  const scope = `This is step ${i + 1} of ${t.steps.length} of drawing ${t.subject}.`;
  if (i === 0) return `${STYLE_DRAW} ${scope} ${s.prompt} Draw ONLY this part, nothing else.`;
  return `${STYLE_DRAW} ${scope} Keep everything already drawn in the reference image exactly where it is, ` +
    `but redraw any orange lines in black. ${s.prompt} Draw ONLY the new part in orange; do not draw any part that belongs to a later step.`;
}

// ------------------------------------------------------------------ API
async function call(path, init) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('Defina OPENAI_API_KEY (ou rode com --dry para só ver os prompts).');
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`${BASE}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${key}` } });
    const body = await res.json().catch(() => ({}));
    if (res.ok) return Buffer.from(body.data[0].b64_json, 'base64');
    const msg = body?.error?.message || res.statusText;
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = 5000 * attempt;
      console.warn(`   ⏳ ${res.status} ${msg} — tentando de novo em ${wait / 1000}s`);
      await new Promise(r => setTimeout(r, wait));
      continue;
    }
    const err = new Error(`${res.status}: ${msg}`);
    err.blocked = res.status === 400 && /safety|moderation|policy|copyright|blocked/i.test(`${msg} ${body?.error?.code}`);
    throw err;
  }
}

const generate = prompt => call('/images/generations', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ model: MODEL, prompt, size: '1024x1024', quality: QUALITY, output_format: 'webp', n: 1 }),
});

function edit(prompt, image) {
  const form = new FormData();
  form.append('model', MODEL);
  form.append('prompt', prompt);
  form.append('image', new Blob([image], { type: 'image/webp' }), 'anterior.webp');
  form.append('size', '1024x1024');
  form.append('quality', QUALITY);
  form.append('output_format', 'webp');
  if (MODEL.startsWith('gpt-image-1')) form.append('input_fidelity', 'high');
  return call('/images/edits', { method: 'POST', body: form });
}

// ------------------------------------------------------------------ geração
async function run(t) {
  const items = plan(t);
  console.log(`\n🎨 ${t.title} (${items.length} imagens)`);
  let prev = null;
  for (const it of items) {
    const file = imgPath(t.id, it.n);
    if (args.dry) { console.log(`   ${it.n}. ${it.prompt}`); continue; }
    if (!args.force && await exists(file)) { prev = await readFile(file); console.log(`   ${it.n}. já existe`); continue; }
    const img = prev ? await edit(it.prompt, prev) : await generate(it.prompt);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, img);
    prev = img;
    console.log(`   ${it.n}. ✅ ${file.replace(ROOT + '/', '')}`);
  }
}

async function writeData() {
  const out = [];
  for (const t of TUTORIALS) {
    const items = plan(t);
    const ok = await Promise.all(items.map(it => exists(imgPath(t.id, it.n))));
    if (!ok.every(Boolean)) { console.log(`   (sem imagens completas, fora do app: ${t.title})`); continue; }
    const { subject, ...rest } = t;
    out.push({ ...rest, steps: items.map(it => ({ text: it.text, img: imgUrl(t.id, it.n) })) });
  }
  if (!out.length) { console.log('\nNenhum tutorial com imagens completas: data.js não foi alterado.'); return; }
  const js = '// Gerado por scripts/gerar-imagens.mjs — edite scripts/roteiros.mjs e rode o script de novo.\n' +
    `const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};\n\n` +
    `const TUTORIALS = ${JSON.stringify(out, null, 2)};\n`;
  await writeFile(join(ROOT, 'data.js'), js);
  console.log(`\n📦 data.js atualizado com ${out.length} tutoriais.`);
}

const todo = TUTORIALS.filter(t => !only || only.has(t.id));
const failed = [];
if (!args['so-dados']) {
  for (const t of todo) {
    try { await run(t); } catch (e) {
      failed.push(t.title);
      console.error(`   ❌ ${t.title}: ${e.message}${e.blocked ? ' (a OpenAI recusou este pedido)' : ''}`);
      if (/OPENAI_API_KEY/.test(e.message)) break;
    }
  }
}
if (!args.dry) await writeData();
if (failed.length) { console.log(`\nNão gerados: ${failed.join(', ')}`); process.exitCode = 1; }
