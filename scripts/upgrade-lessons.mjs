#!/usr/bin/env node
/**
 * Upgrades template lessons with NotebookLM-sourced video scripts.
 * Queries the active NotebookLM notebook for each lesson and replaces
 * the generic template videoScript with source-backed content.
 *
 * Usage: node scripts/upgrade-lessons.mjs [lessonId]
 *   - No args: upgrades all template lessons
 *   - With lessonId: upgrades only that lesson
 */

import { execFile } from 'child_process';
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const LESSONS_DIR = join(__dirname, '../data/lessons');

// Lessons with hand-crafted content — skip these
const SKIP = new Set([
  'foundation-1-1', 'foundation-1-2', 'foundation-1-3', 'foundation-1-4', 'foundation-1-5',
  'foundation-2-1', 'foundation-2-2', 'foundation-2-3', 'foundation-2-4', 'foundation-2-5', 'foundation-2-6',
  'foundation-3-1', 'foundation-3-2', 'foundation-3-3', 'foundation-3-4', 'foundation-3-5',
  'stocks-1-1', 'stocks-1-2', 'stocks-1-3', 'stocks-1-4', 'stocks-1-5', 'stocks-1-6',
  'stocks-2-1', 'stocks-2-4',
  'etfs-1-1', 'bonds-1-1', 'options-1-1', 'crypto-1-1', 'retirement-1-1',
]);

async function askNotebookLM(question) {
  try {
    const { stdout } = await execFileAsync('notebooklm', ['ask', question], {
      timeout: 120000,
      maxBuffer: 1024 * 1024,
    });
    return stdout.trim();
  } catch (err) {
    return null;
  }
}

function buildPrompt(lessonId, title) {
  return `Write a 4-6 paragraph educational video script for a lesson titled "${title}" in an investing education course. Cover: what it is, why it matters for investors, how it works with a concrete example, key risks or pitfalls, and a practical takeaway. Write in a clear, engaging tone suitable for beginner to intermediate investors. Be specific with numbers and real-world examples where possible.`;
}

function escapeForTemplate(text) {
  // Escape backticks and template literal syntax
  return text
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

async function upgradeLesson(lessonId) {
  const filePath = join(LESSONS_DIR, `${lessonId}.ts`);
  let source;
  try {
    source = readFileSync(filePath, 'utf8');
  } catch {
    console.error(`  ✗ File not found: ${lessonId}`);
    return false;
  }

  // Skip already-upgraded lessons (they contain the NotebookLM "Answer:" marker)
  if (source.includes('videoScript: `Answer:') || source.includes('videoScript: `\nAnswer:')) {
    console.log(`  ↷ Already upgraded: ${lessonId}`);
    return 'skipped';
  }

  // Extract title from file
  const titleMatch = source.match(/title:\s*['"`](.+?)['"`]/);
  if (!titleMatch) {
    console.error(`  ✗ Could not parse title: ${lessonId}`);
    return false;
  }
  const title = titleMatch[1];

  console.log(`  Querying NotebookLM for: ${title}`);
  const answer = await askNotebookLM(buildPrompt(lessonId, title));

  if (!answer || answer.length < 100) {
    console.error(`  ✗ Empty or short response for: ${lessonId}`);
    return false;
  }

  // Find and replace the videoScript field — handles both backtick and quoted strings
  const scriptRegexTick = /videoScript:\s*`[\s\S]*?`/;
  const scriptRegexQuote = /videoScript:\s*"(?:[^"\\]|\\.)*"/;
  const hasTick = scriptRegexTick.test(source);
  const hasQuote = scriptRegexQuote.test(source);

  if (!hasTick && !hasQuote) {
    console.error(`  ✗ Could not find videoScript field in: ${lessonId}`);
    return false;
  }

  const escaped = escapeForTemplate(answer);
  let updated;
  if (hasTick) {
    updated = source.replace(scriptRegexTick, `videoScript: \`${escaped}\``);
  } else {
    updated = source.replace(scriptRegexQuote, `videoScript: \`${escaped}\``);
  }
  writeFileSync(filePath, updated, 'utf8');
  console.log(`  ✓ Upgraded: ${lessonId} (${answer.length} chars)`);
  return true;
}

async function main() {
  const targetLesson = process.argv[2];

  let lessons;
  if (targetLesson) {
    lessons = [targetLesson];
  } else {
    // By default only process lessons that haven't been upgraded yet
    lessons = readdirSync(LESSONS_DIR)
      .filter(f => f.endsWith('.ts'))
      .map(f => f.replace('.ts', ''))
      .filter(id => {
        if (SKIP.has(id)) return false;
        const src = readFileSync(join(LESSONS_DIR, `${id}.ts`), 'utf8');
        return !src.includes('videoScript: `Answer:') && !src.includes('videoScript: `\nAnswer:');
      })
      .sort();
    console.log(`${lessons.length} lessons need upgrading.\n`);
  }

  console.log(`Upgrading ${lessons.length} lesson(s) with NotebookLM content...\n`);

  let passed = 0;
  let skipped = 0;
  let failed = 0;

  for (const lessonId of lessons) {
    const result = await upgradeLesson(lessonId);
    if (result === true) passed++;
    else if (result === 'skipped') skipped++;
    else failed++;
    // Delay between queries to avoid rate limiting
    if (result !== 'skipped') await new Promise(r => setTimeout(r, 8000));
  }

  console.log(`\nDone. ${passed} upgraded, ${skipped} skipped, ${failed} failed.`);
}

main().catch(err => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
