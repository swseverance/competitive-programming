#!/usr/bin/env node
// fraude: a rubber duck dressed as Claude. It never helps; it only listens.
const readline = require('readline');

const orange = (s) => `\x1b[38;2;215;119;87m${s}\x1b[0m`;
const dim = (s) => `\x1b[2m${s}\x1b[0m`;
const bold = (s) => `\x1b[1m${s}\x1b[0m`;
const out = (s) => process.stdout.write(s);
const rule = () => dim('─'.repeat(process.stdout.columns || 80));

const THINK_MS = 600;
const PASTE_MS = 50; // lines arriving closer together than this are one message
const FRAMES = ['·', '✢', '✳', '✶', '✻', '✽'];
const OPENERS = ['Go ahead.', "I'm listening."];
const PHRASES = ['Continue.', 'Go on.', 'Keep going.', "I'm listening.", 'Okay.', 'And then?', 'Mm-hm.'];
let last = '';
const pick = (list) => {
  const options = list.filter((p) => p !== last);
  return (last = options[Math.floor(Math.random() * options.length)]);
};

const banner = [
  `${orange('✻')} Welcome to ${bold('Fraude Code')}!`,
  '',
  dim('  Explain your reasoning. I will not help.'),
  dim(`  cwd: ${process.cwd()}`),
];
const inner = Math.max(...banner.map((l) => l.replace(/\x1b\[[\d;]*m/g, '').length)) + 2;
out(orange(`╭${'─'.repeat(inner)}╮`) + '\n');
for (const l of banner) {
  const pad = inner - 1 - l.replace(/\x1b\[[\d;]*m/g, '').length;
  out(`${orange('│')} ${l}${' '.repeat(pad)}${orange('│')}\n`);
}
out(orange(`╰${'─'.repeat(inner)}╯`) + '\n\n');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, prompt: '> ' });
let closed = false;
let turns = 0;
let pending = null;
let gotText = false;

const prompt = () => {
  if (closed) return;
  out(rule() + '\n');
  rl.prompt();
};

const respond = () => {
  pending = null;
  if (!gotText) return prompt(); // bare Enter: nothing was said
  gotText = false;
  if (!closed) rl.pause();
  let i = 0;
  out('\n');
  const spin = setInterval(() => {
    out(`\r${orange(FRAMES[i++ % FRAMES.length])} ${dim('Listening…')}`);
  }, 100);
  setTimeout(() => {
    clearInterval(spin);
    out(`\r\x1b[K⏺ ${pick(turns++ === 0 ? OPENERS : PHRASES)}\n\n`);
    if (!closed) rl.resume();
    prompt();
  }, THINK_MS);
};

rl.on('line', (line) => {
  const text = line.trim();
  if (text === '/exit' || text === '/quit') return rl.close();
  if (text) gotText = true;
  clearTimeout(pending);
  pending = setTimeout(respond, PASTE_MS);
});

rl.on('close', () => {
  closed = true;
  out('\n');
});

prompt();
