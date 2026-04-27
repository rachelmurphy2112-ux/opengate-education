#!/usr/bin/env node
/**
 * Upgrades remaining template lesson video scripts using OpenAI GPT-4o.
 * Targets only lessons whose videoScript hasn't been upgraded by NotebookLM.
 */

import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const LESSONS_DIR = join(__dirname, '../data/lessons');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

// Hand-crafted lessons — never overwrite
const SKIP = new Set([
  'foundation-1-1', 'foundation-1-2', 'foundation-1-3', 'foundation-1-4', 'foundation-1-5',
  'foundation-2-1', 'foundation-2-2', 'foundation-2-3', 'foundation-2-4', 'foundation-2-5', 'foundation-2-6',
  'foundation-3-1', 'foundation-3-2', 'foundation-3-3', 'foundation-3-4', 'foundation-3-5',
  'stocks-1-1', 'stocks-1-2', 'stocks-1-3', 'stocks-1-4', 'stocks-1-5', 'stocks-1-6',
  'stocks-2-1', 'stocks-2-4',
  'etfs-1-1', 'bonds-1-1', 'options-1-1', 'crypto-1-1', 'retirement-1-1',
]);

function isUpgraded(source) {
  return source.includes('videoScript: `Answer:') || source.includes('videoScript: `\nAnswer:');
}

function escapeForTemplate(text) {
  return text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
}

async function generateScript(title, description) {
  const prompt = `You are writing a professional educational video script for an investing course lesson titled "${title}".

Description: ${description}

Write a 5-paragraph video script that covers:
1. What this concept is and why it matters to investors
2. How it works mechanically, with a concrete real-world example using specific numbers
3. A second example or deeper application showing nuance
4. Key risks, pitfalls, or common mistakes investors make with this concept
5. Practical takeaway — what the viewer should do or understand after watching

Write in a clear, direct, engaging tone for beginner to intermediate investors. Use plain English. Be specific — use actual numbers, ticker symbols, or real examples where helpful. No fluff. Do not use headers or bullet points — write flowing paragraphs as spoken narration.`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenAI error ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.choices[0].message.content.trim();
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

  if (isUpgraded(source)) {
    console.log(`  ↷ Already upgraded: ${lessonId}`);
    return 'skipped';
  }

  const titleMatch = source.match(/title:\s*['"`](.+?)['"`]/);
  const descMatch = source.match(/description:\s*['"`](.+?)['"`]/);
  if (!titleMatch) {
    console.error(`  ✗ Could not parse title: ${lessonId}`);
    return false;
  }

  const title = titleMatch[1];
  const description = descMatch ? descMatch[1] : '';

  try {
    const script = await generateScript(title, description);

    if (!script || script.length < 100) {
      console.error(`  ✗ Short response for: ${lessonId}`);
      return false;
    }

    const scriptRegexTick = /videoScript:\s*`[\s\S]*?`/;
    const scriptRegexQuote = /videoScript:\s*"(?:[^"\\]|\\.)*"/;
    const hasTick = scriptRegexTick.test(source);
    const hasQuote = scriptRegexQuote.test(source);

    if (!hasTick && !hasQuote) {
      console.error(`  ✗ Could not find videoScript field: ${lessonId}`);
      return false;
    }

    const escaped = escapeForTemplate(script);
    const updated = hasTick
      ? source.replace(scriptRegexTick, `videoScript: \`${escaped}\``)
      : source.replace(scriptRegexQuote, `videoScript: \`${escaped}\``);

    writeFileSync(filePath, updated, 'utf8');
    console.log(`  ✓ ${lessonId} — ${script.length} chars`);
    return true;
  } catch (err) {
    console.error(`  ✗ Error for ${lessonId}: ${err.message}`);
    return false;
  }
}

async function main() {
  const targetLesson = process.argv[2];

  let lessons;
  if (targetLesson) {
    lessons = [targetLesson];
  } else {
    lessons = readdirSync(LESSONS_DIR)
      .filter(f => f.endsWith('.ts'))
      .map(f => f.replace('.ts', ''))
      .filter(id => {
        if (SKIP.has(id)) return false;
        const src = readFileSync(join(LESSONS_DIR, `${id}.ts`), 'utf8');
        return !isUpgraded(src);
      })
      .sort();
  }

  console.log(`${lessons.length} lessons to upgrade with GPT-4o.\n`);

  let passed = 0, skipped = 0, failed = 0;

  for (const lessonId of lessons) {
    const result = await upgradeLesson(lessonId);
    if (result === true) passed++;
    else if (result === 'skipped') skipped++;
    else failed++;
  }

  console.log(`\nDone. ${passed} upgraded, ${skipped} skipped, ${failed} failed.`);
}

main().catch(err => {
  console.error('Fatal:', err.message);
  process.exit(1);
});
