import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const prices = readFileSync(resolve(root, 'content/info/ai-modeli-i-stoimost.md'), 'utf8');
const modelKeys = text => Array.from(text.matchAll(/^\|[^|]*\|\s*\x60([a-z0-9_]+)\x60\s*\|/gm), m => m[1]);
const catalog = new Set(modelKeys(prices));
const tracker = new Set();
const removed = /(?:^|[^a-z])(?:kling|topaz|hailuo|image_upscale|minimax_hailuo|hollywood_video|seedance 2\.0 pro|veo 3\.1 quality|seedream 5\.0 lite|gemini 3\.1 pro|claude sonnet 5|deepseek v4 (?:pro|flash)|grok build 0\.1)(?![a-z0-9])/i;
if (!catalog.size || catalog.size !== modelKeys(prices).length) errors.push('Каталог пуст или содержит повторяющиеся ключи');
let checked = 0;
for (const summary of ['SUMMARY.md', 'content/SUMMARY.md']) {
  const path = resolve(root, summary);
  const text = readFileSync(path, 'utf8');
  const links = [...text.matchAll(/\]\(([^)]+\.md)\)/g)].map(match => match[1]);
  if (!links.length) errors.push(`${summary}: пустое оглавление`);
  for (const link of links) {
    const target = resolve(dirname(path), decodeURIComponent(link));
    const label = relative(root, target);
    if (relative(root, target).startsWith('..') || !existsSync(target)) {
      errors.push(`${summary}: отсутствует ${link}`);
      continue;
    }
    const markdown = readFileSync(target, 'utf8').replace(/^\uFEFF/, '');
    const body = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
      .replace(/^#{1,6}\s+.*$/gm, '').trim();
    if (markdown.includes('\0')) errors.push(`${label}: неверная кодировка`);
    if (body.length < 40) errors.push(`${label}: нет содержимого статьи`);
    if (removed.test(link) || removed.test(markdown) || /снятые варианты|снята с каталога/i.test(markdown)) {
      errors.push(`${label}: в навигации или тексте есть снятая модель`);
    }
    if (link.startsWith('treker-zaprosy/')) {
      for (const match of markdown.matchAll(/"model"\s*:\s*"([a-z0-9_]+)"|\x60model\x60\s*[=|]\s*\x60([a-z0-9_]+)\x60/gi)) {
        const key = match[1] || match[2];
        if (!['global','model_key'].includes(key) && !catalog.has(key)) errors.push(`${label}: пример с неизвестной моделью ${key}`);
      }
      for (const key of modelKeys(markdown)) {
        if (catalog.has(key)) tracker.add(key);
      }
    }
    checked++;
  }
}
for (const key of catalog) if (!tracker.has(key)) errors.push('В Трекере нет ключа ' + key);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Проверено ${checked} ссылок оглавлений: моделей в каталоге и Трекере — ${catalog.size}.`);
}
