// ============================================================
//  Antigravity AI Simulation Engine
//  All content is FAKE — purely for display purposes 😎
// ============================================================

// --- CODE POOL ---
// Each entry = {filename, lines[]}  lines=array of {text, type} 
// types: 'kw','fn','str','cm','num','var','plain'
const codePool = [
  { filename: 'index.html', lines: [
    [{t:'cm',v:'<!-- Antigravity App v2.1.0 -->'}],
    [{t:'kw',v:'<!DOCTYPE html>'}],
    [{t:'plain',v:'<'},{t:'kw',v:'html'},{t:'plain',v:' lang="zh-TW">'}],
    [{t:'plain',v:'<'},{t:'kw',v:'head'},{t:'plain',v:'>'}],
    [{t:'plain',v:'  <'},{t:'kw',v:'meta'},{t:'plain',v:' charset="'},{t:'str',v:'UTF-8'},{t:'plain',v:'">'}],
    [{t:'plain',v:'  <'},{t:'kw',v:'title'},{t:'plain',v:'>'},{t:'str',v:'Antigravity | System'},{t:'plain',v:'</'},{t:'kw',v:'title'},{t:'plain',v:'>'}],
    [{t:'plain',v:'  <'},{t:'kw',v:'link'},{t:'plain',v:' rel="'},{t:'str',v:'stylesheet'},{t:'plain',v:'" href="'},{t:'str',v:'style.css'},{t:'plain',v:'">'}],
    [{t:'plain',v:'</'},{t:'kw',v:'head'},{t:'plain',v:'>'}],
    [{t:'cm',v:'<!-- Main Content -->'}],
    [{t:'plain',v:'<'},{t:'kw',v:'body'},{t:'plain',v:'>'}],
    [{t:'plain',v:'  <'},{t:'kw',v:'div'},{t:'plain',v:' class="'},{t:'str',v:'container'},{t:'plain',v:'">'}],
    [{t:'plain',v:'    <'},{t:'kw',v:'h1'},{t:'plain',v:'>'},{t:'str',v:'Welcome'},{t:'plain',v:'</'},{t:'kw',v:'h1'},{t:'plain',v:'>'}],
  ]},
  { filename: 'main.js', lines: [
    [{t:'cm',v:'// Initializing core modules...'}],
    [{t:'kw',v:'import'},{t:'plain',v:' { '},{t:'fn',v:'CoreEngine'},{t:'plain',v:' } from '},{t:'str',v:"'./engine'"}],
    [{t:'plain',v:''}],
    [{t:'kw',v:'const'},{t:'plain',v:' engine = '},{t:'kw',v:'new'},{t:'plain',v:' '},{t:'fn',v:'CoreEngine'},[{t:'plain',v:'({'}]],
    [{t:'plain',v:'  version: '},{t:'str',v:"'2.1.0'"},{t:'plain',v:','}],
    [{t:'plain',v:'  debug: '},{t:'kw',v:'true'},{t:'plain',v:','}],
    [{t:'plain',v:'  plugins: ['},{t:'str',v:"'auth'"},{t:'plain',v:', '},{t:'str',v:"'database'"},{t:'plain',v:']'}],
    [{t:'plain',v:'});'}],
    [{t:'plain',v:''}],
    [{t:'kw',v:'async'},{t:'plain',v:' '},{t:'kw',v:'function'},{t:'plain',v:' '},{t:'fn',v:'bootstrap'},{t:'plain',v:'() {'}],
    [{t:'plain',v:'  '},{t:'kw',v:'await'},{t:'plain',v:' engine.'},{t:'fn',v:'init'},{t:'plain',v:'();'}],
    [{t:'plain',v:'  '},{t:'fn',v:'console'},{t:'plain',v:'.'},{t:'fn',v:'log'},{t:'plain',v:'('},{t:'str',v:"'System ready'"},{t:'plain',v:');'}],
    [{t:'plain',v:'}'}],
    [{t:'plain',v:''}],
    [{t:'fn',v:'bootstrap'},{t:'plain',v:'();'}],
  ]},
  { filename: 'database.py', lines: [
    [{t:'cm',v:'# Database Connection Layer'}],
    [{t:'kw',v:'import'},{t:'plain',v:' psycopg2'}],
    [{t:'kw',v:'from'},{t:'plain',v:' dotenv '},{t:'kw',v:'import'},{t:'plain',v:' load_dotenv'}],
    [{t:'plain',v:''}],
    [{t:'fn',v:'load_dotenv'},[{t:'plain',v:'()'}]],
    [{t:'plain',v:''}],
    [{t:'kw',v:'class'},{t:'plain',v:' '},{t:'fn',v:'Database'},{t:'plain',v:':'}],
    [{t:'plain',v:'    '},{t:'kw',v:'def'},{t:'plain',v:' '},{t:'fn',v:'__init__'},{t:'plain',v:'(self, url):'}],
    [{t:'plain',v:'        self.'},{t:'var',v:'conn'},{t:'plain',v:' = '},{t:'fn',v:'psycopg2.connect'},{t:'plain',v:'(url)'}],
    [{t:'plain',v:'        self.'},{t:'var',v:'cursor'},{t:'plain',v:' = self.conn.'},{t:'fn',v:'cursor'},{t:'plain',v:'()'}],
    [{t:'plain',v:''}],
    [{t:'plain',v:'    '},{t:'kw',v:'def'},{t:'plain',v:' '},{t:'fn',v:'query'},{t:'plain',v:'(self, sql):'}],
    [{t:'plain',v:'        self.cursor.'},{t:'fn',v:'execute'},{t:'plain',v:'(sql)'}],
    [{t:'plain',v:'        '},{t:'kw',v:'return'},{t:'plain',v:' self.cursor.'},{t:'fn',v:'fetchall'},{t:'plain',v:'()'}],
  ]},
  { filename: 'style.css', lines: [
    [{t:'cm',v:'/* Antigravity Design System */'}],
    [{t:'fn',v:':root'},{t:'plain',v:' {'}],
    [{t:'plain',v:'  '},{t:'var',v:'--primary'},{t:'plain',v:': '},{t:'num',v:'#2f81f7'},{t:'plain',v:';'}],
    [{t:'plain',v:'  '},{t:'var',v:'--bg'},{t:'plain',v:': '},{t:'num',v:'#0d1117'},{t:'plain',v:';'}],
    [{t:'plain',v:'}'}],
    [{t:'plain',v:''}],
    [{t:'fn',v:'body'},{t:'plain',v:' {'}],
    [{t:'plain',v:'  '},{t:'var',v:'background'},{t:'plain',v:': var('},{t:'var',v:'--bg'},{t:'plain',v:');'}],
    [{t:'plain',v:'  '},{t:'var',v:'font-family'},{t:'plain',v:': '},{t:'str',v:"'Segoe UI'"},{t:'plain',v:', sans-serif;'}],
    [{t:'plain',v:'}'}],
  ]},
];

// --- TERMINAL LOG POOL ---
const termLogs = [
  { type: 'info',    text: '> npx -y http-server ./ -p 5500' },
  { type: 'success', text: 'Starting up http-server, serving ./' },
  { type: 'success', text: 'Server available at: http://127.0.0.1:5500' },
  { type: 'info',    text: '> Checking process health... [OK]' },
  { type: 'info',    text: '> git status --short' },
  { type: 'warn',    text: 'M  index.html' },
  { type: 'warn',    text: 'M  style.css' },
  { type: 'success', text: '> npm run lint — 0 errors, 0 warnings' },
  { type: 'info',    text: '> Verifying database connection...' },
  { type: 'success', text: 'Connection pool established (5 threads)' },
  { type: 'info',    text: '> Running unit tests...' },
  { type: 'success', text: 'Test Suites: 12 passed, 12 total' },
  { type: 'info',    text: '> Syncing config with remote...' },
  { type: 'success', text: 'Config synced. No conflicts found.' },
  { type: 'info',    text: '> docker ps -a | grep app' },
  { type: 'success', text: 'app_container   Up 3 hours   0.0.0.0:3000->3000/tcp' },
  { type: 'warn',    text: 'WARN: Memory usage at 72% — consider scaling' },
];

// --- CMD COMMAND POOL ---
const cmdCommands = [
  ['npx -y create-next-app ./ --skip-install', 'Initialized Next.js project scaffold.'],
  ['git add -A && git commit -m "feat: auto update"', '[main 3a1f2c0] feat: auto update\n  3 files changed, 47 insertions(+), 12 deletions(-)'],
  ['docker-compose up -d', 'Creating network "app_default"...\nStarting app_db_1 ... done\nStarting app_api_1 ... done'],
  ['npm run build', '> next build\n✓ Compiled in 4.2s\n✓ Generating static pages (24/24)\n✓ Build complete'],
  ['vercel deploy --prod', 'Deploying to production...\n✓ Deployment ready at https://app.vercel.app'],
  ['psql -U admin -d maindb -c "VACUUM ANALYZE;"', 'VACUUM\nANALYZE'],
];

// --- AI STEP MESSAGES ---
const aiStepMessages = [
  'Analyzing project structure and dependencies...',
  'Correcting the Dev Dashboard layout file.',
  'Now building the Coach module core workflow.',
  'Verifying schema and implementing RLS policies.',
  'Running integration tests for new endpoints.',
  'Generating production build and deploying to Edge.',
  'Syncing remote config and restarting services.',
  'Final verification: checking 0 lint errors.',
];

// ============================================================
//  DOM REFS
// ============================================================
const codeArea   = document.getElementById('code-area');
const lineNums   = document.getElementById('line-nums');
const termBody   = document.getElementById('terminal-body');
const cmdWindow  = document.getElementById('cmd-window');
const cmdBody    = document.getElementById('cmd-body');
const aiDynSteps = document.getElementById('ai-dynamic-steps');

let lineCount = 1;
let codePoolIdx = 0;
let termLogIdx = 0;
let aiStepIdx = 0;

// ============================================================
//  HELPERS
// ============================================================
function buildSpan(type, value) {
  const classMap = { kw:'kw', fn:'fn', str:'str', cm:'cm', num:'num', var:'var', plain:'' };
  const cls = classMap[type] || '';
  const s = document.createElement('span');
  if (cls) s.className = cls;
  s.textContent = value;
  return s;
}

function addTermLine(type, text) {
  const d = document.createElement('div');
  d.className = `t-line t-${type}`;
  d.textContent = text;
  termBody.appendChild(d);
  termBody.scrollTop = termBody.scrollHeight;
  // Keep max 60 lines
  while (termBody.children.length > 60) termBody.removeChild(termBody.firstChild);
}

function addAiStep(text) {
  const d = document.createElement('div');
  d.className = 'ai-dynamic-entry ai-message';
  d.innerHTML = `<span style="color:#3fb950">▸</span> <span>${text}</span>`;
  aiDynSteps.appendChild(d);
  // keep only last 4 steps
  while (aiDynSteps.children.length > 4) aiDynSteps.removeChild(aiDynSteps.firstChild);
  d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ============================================================
//  TYPING ENGINE
// ============================================================
async function typeSnippet(snippet) {
  for (const tokens of snippet.lines) {
    // Line number
    const numDiv = document.createElement('div');
    numDiv.textContent = lineCount++;
    lineNums.appendChild(numDiv);

    // Code line
    const lineDiv = document.createElement('div');
    codeArea.appendChild(lineDiv);

    // Cursor element (reused, moved to end each char)
    const cursor = document.createElement('span');
    cursor.className = 'cursor';

    // Flatten tokens into chars
    const flatTokens = Array.isArray(tokens[0]) ? tokens.flat() : tokens;
    for (const tok of flatTokens) {
      const chars = tok.v !== undefined ? tok.v : (typeof tok === 'string' ? tok : '');
      const type  = tok.t || 'plain';
      for (const ch of chars) {
        const s = buildSpan(type, ch);
        lineDiv.appendChild(s);
        lineDiv.appendChild(cursor);
        codeArea.scrollTop = codeArea.scrollHeight;
        await sleep(Math.random() * 22 + 8);
      }
    }
    await sleep(60);
  }
}

// ============================================================
//  CMD POPUP
// ============================================================
async function showCmd() {
  const [cmd, output] = cmdCommands[Math.floor(Math.random() * cmdCommands.length)];
  cmdWindow.style.display = 'block';
  cmdBody.innerHTML = '';

  // Type the command
  const prompt = document.createElement('div');
  prompt.style.color = '#528bff';
  prompt.textContent = '$ ';
  cmdBody.appendChild(prompt);

  for (const ch of cmd) {
    prompt.textContent += ch;
    await sleep(30);
  }
  await sleep(400);

  // Type the output
  const lines = output.split('\n');
  for (const ln of lines) {
    const outDiv = document.createElement('div');
    outDiv.style.color = '#3fb950';
    outDiv.textContent = ln;
    cmdBody.appendChild(outDiv);
    cmdBody.scrollTop = cmdBody.scrollHeight;
    await sleep(300);
  }

  await sleep(2500);
  cmdWindow.style.display = 'none';
}

// ============================================================
//  STATUS CHECK (every 2 seconds)
// ============================================================
function statusCheck() {
  const log = termLogs[termLogIdx % termLogs.length];
  addTermLine(log.type, log.text);
  termLogIdx++;
}

// ============================================================
//  SLEEP
// ============================================================
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ============================================================
//  MAIN LOOP
// ============================================================
async function main() {
  // Initial terminal lines
  addTermLine('info',    '$ Antigravity Engine v4.2.0 starting...');
  addTermLine('success', 'All systems nominal.');
  addTermLine('info',    '$ http-server running on http://localhost:5500');

  // Status check every 2 seconds
  setInterval(statusCheck, 2000);

  // CMD popup every ~15-25 seconds randomly
  async function cmdLoop() {
    while (true) {
      await sleep(15000 + Math.random() * 10000);
      showCmd(); // fire-and-forget
    }
  }
  cmdLoop();

  // AI step every ~8 seconds
  async function aiLoop() {
    await sleep(3000);
    while (true) {
      addAiStep(aiStepMessages[aiStepIdx % aiStepMessages.length]);
      aiStepIdx++;
      await sleep(8000 + Math.random() * 4000);
    }
  }
  aiLoop();

  // Continuously type code
  while (true) {
    const snippet = codePool[codePoolIdx % codePool.length];
    codePoolIdx++;

    // Update active tab label
    const tabs = document.querySelectorAll('.tab');
    if (tabs[0]) tabs[0].textContent = `✕   ${snippet.filename}`;

    // Update sidebar active file
    const files = document.querySelectorAll('.tree-file');
    files.forEach(f => f.classList.remove('active'));
    const match = [...files].find(f => f.textContent.includes(snippet.filename));
    if (match) match.classList.add('active');

    await typeSnippet(snippet);
    await sleep(2500);

    // Clear if too many lines
    if (lineCount > 120) {
      codeArea.innerHTML = '';
      lineNums.innerHTML = '';
      lineCount = 1;
    }
  }
}

document.addEventListener('DOMContentLoaded', main);
