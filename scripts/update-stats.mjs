#!/usr/bin/env node
// Recounts the list and writes the numbers into both READMEs.
//
//   node scripts/update-stats.mjs            # update the files
//   node scripts/update-stats.mjs --check    # fail if they are out of date
//
// Two places are kept in sync: the summary line between the <!-- stats -->
// markers above the Contents list, and the count after each Contents link.
// Counting is driven by the files themselves, so a new section or entry is
// picked up without touching this script.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

// Sections that hold links to other lists rather than skills.
const NOT_SKILLS = new Set(['Related Lists', '相关列表']);

const FILES = [
  {
    name: 'README.md',
    contents: '## Contents',
    line: (skills, sections, date) =>
      `**${skills} skills** in ${sections} categories · last counted ${date}`,
  },
  {
    name: 'README.zh-CN.md',
    contents: '## 目录',
    line: (skills, sections, date) =>
      `**已收录 ${skills} 个 skill**，分布在 ${sections} 个分类 · 最后统计于 ${date}`,
  },
];

const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

const results = [];

for (const file of FILES) {
  const path = join(REPO, file.name);
  const lines = readFileSync(path, 'utf8').split('\n');

  // Count entries per section.
  const counts = new Map();
  let section = null;
  for (const line of lines) {
    if (line.startsWith('## ')) {
      section = line.slice(3).trim();
      continue;
    }
    if (/^- \[[^\]]*\]\(/.test(line) && section) {
      counts.set(section, (counts.get(section) ?? 0) + 1);
    }
  }

  // The Contents list defines which sections are skill categories.
  const start = lines.indexOf(file.contents);
  if (start === -1) throw new Error(`${file.name}: no "${file.contents}" heading`);
  let end = start + 1;
  while (end < lines.length && !lines[end].startsWith('## ')) end++;

  const navRe = /^(- \[)([^\]]+)(\]\([^)]+\))(?: \(\d+\))?\s*$/;
  let categories = 0;
  let skills = 0;

  for (let i = start + 1; i < end; i++) {
    const m = lines[i].match(navRe);
    if (!m) continue;
    const [, open, label, link] = m;
    if (NOT_SKILLS.has(label)) continue;
    const n = counts.get(label);
    if (n === undefined) throw new Error(`${file.name}: no section matching "${label}"`);
    lines[i] = `${open}${label}${link} (${n})`;
    categories++;
    skills += n;
  }
  if (!categories) throw new Error(`${file.name}: no categories found in the Contents list`);

  // Summary line, created on first run and rewritten afterwards.
  const open = lines.indexOf('<!-- stats -->');
  const close = lines.indexOf('<!-- /stats -->');
  const summary = file.line(skills, categories, today);
  if (open !== -1 && close > open) {
    lines.splice(open + 1, close - open - 1, summary);
  } else if (open !== -1 || close !== -1) {
    throw new Error(`${file.name}: unpaired stats marker`);
  } else {
    lines.splice(start, 0, '<!-- stats -->', summary, '<!-- /stats -->', '');
  }

  const next = lines.join('\n');
  const before = readFileSync(path, 'utf8');
  results.push({ file: file.name, skills, categories, changed: next !== before });
  if (!CHECK && next !== before) writeFileSync(path, next);
}

const [en, zh] = results;
if (en.skills !== zh.skills || en.categories !== zh.categories) {
  throw new Error(
    `the two files disagree: ${en.file} has ${en.skills}/${en.categories}, ` +
      `${zh.file} has ${zh.skills}/${zh.categories}`,
  );
}

console.log(`${en.skills} skills in ${en.categories} categories, counted ${today}`);

if (CHECK) {
  const stale = results.filter((r) => r.changed).map((r) => r.file);
  if (stale.length) {
    console.error(`out of date: ${stale.join(', ')} — run node scripts/update-stats.mjs`);
    process.exit(1);
  }
  console.log('stats are up to date');
} else {
  for (const r of results) console.log(`${r.file}: ${r.changed ? 'updated' : 'already current'}`);
}
