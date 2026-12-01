const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const screen = document.querySelector('#terminal-screen');
const terminal = document.querySelector('.terminal');
const form = document.querySelector('#terminal-form');
const input = document.querySelector('#terminal-input');
const prompt = document.querySelector('#terminal-prompt');

if (screen && terminal && form && input && prompt) {
  terminal.addEventListener('click', () => input.focus());
  const files = {
    'work.md': [
      '# Selected work',
      '',
      '## Get-Me-Hired',
      'AI voice interview platform with contextual RAG.',
      'Go · Python/Flask · SQLC · PostgreSQL · Pinecone',
      'LiveKit · LangChain · Deepgram · React',
      '',
      '## endpointX',
      'Gamified API evaluation with isolated Docker workers.',
      'Go · RabbitMQ · Docker · PostgreSQL',
      '',
      '## Face Finder',
      'Event photo search using facial embeddings.',
      'Python · FastAPI · RabbitMQ · Pinecone · Cloudflare R2 · PostgreSQL',
      '',
      '## rproxie',
      'Go reverse proxy: health checks, round-robin balancing,',
      'token-bucket rate limiting, structured logs, graceful shutdown.',
      '',
      '## interpreter',
      'An interpreter for a custom language, built from scratch.'
    ],
    'hackathons.md': [
      '# Hackathon log',
      '',
      '1st — Inventra 24 Hour Hackathon (2025)',
      'KLECET, Chikkodi',
      '',
      '2nd — CodeRush National Hackathon (2025)',
      'GM University, Davangere',
      '',
      '3rd — Alphabyte 3.0 (2026)',
      'PCCOE, Pune'
    ],
    'about.md': [
      '# About',
      '',
      'Full-stack developer focused on backend systems,',
      'distributed systems, and AI applications.',
      '',
      'B.Tech · Computer Science & Business Systems',
      'Kolhapur Institute of Technology · 2023—present',
      'CGPA: 8.87',
      '',
      '## Open source',
      'Authored SeriousDB PR #137: logging, log-level config,',
      'safe errors, and 9 tests. Closed; not merged (overlap #119).',
      '',
      '## Tools',
      'Go · Python · TypeScript · React · PostgreSQL',
      'RabbitMQ · LangChain · Docker'
    ],
    'contact.md': [
      '# Contact',
      '',
      'Email: aditya1.sutar@gmail.com',
      'GitHub: github.com/aditya-sutar-45',
      'LinkedIn: linkedin.com/in/aditya9sutar/',
      '',
      'Pune, India'
    ]
  };

  const transcript = [];
  const history = [];
  let historyIndex = 0;
  let mode = 'shell';
  let currentFile = '';
  let cursorLine = 0;
  let cursorColumn = 0;
  let pendingG = false;
  let scrollOffset = 0;

  const add = (text, type = '') => transcript.push({ text, type });
  const drawShell = () => {
    screen.replaceChildren();
    transcript.slice(-40).forEach(({ text, type }) => {
      const line = document.createElement('div');
      line.className = `terminal-line${type ? ` terminal-${type}` : ''}`;
      if (type === 'command') {
        const prefix = document.createElement('span');
        prefix.className = 'terminal-prompt-text';
        prefix.textContent = 'aditya@portfolio:~$ ';
        const entered = document.createElement('span');
        entered.className = 'terminal-command-text';
        entered.textContent = text;
        line.append(prefix, entered);
      } else {
        line.textContent = text || ' ';
      }
      screen.append(line);
    });
    screen.scrollTop = screen.scrollHeight;
    prompt.textContent = 'aditya@portfolio:~$';
    input.placeholder = 'type a command';
    input.setAttribute('aria-label', 'Enter terminal command');
  };
  const drawVim = () => {
    screen.replaceChildren();
    const source = files[currentFile];
    const visibleLines = Math.max(6, Math.floor((screen.clientHeight - 50) / 23));
    scrollOffset = Math.max(0, Math.min(cursorLine - visibleLines + 3, source.length - visibleLines));
    const end = Math.min(source.length, scrollOffset + visibleLines);
    for (let i = scrollOffset; i < end; i++) {
      const row = document.createElement('div');
      row.className = `terminal-buffer-line${/^#{1,2} /.test(source[i]) ? ' terminal-markdown-heading' : ''}`;
      const number = document.createElement('span');
      number.className = 'terminal-line-no';
      number.textContent = String(i + 1);
      row.append(number);
      if (i === cursorLine) {
        const text = source[i] || ' ';
        const col = Math.min(cursorColumn, text.length);
        row.append(document.createTextNode(text.slice(0, col)));
        const cursor = document.createElement('span');
        cursor.className = 'terminal-cursor';
        cursor.textContent = text[col] || ' ';
        row.append(cursor, document.createTextNode(text.slice(col + 1)));
      } else {
        row.append(document.createTextNode(source[i] || ' '));
      }
      screen.append(row);
    }
    const status = document.createElement('div');
    status.className = 'terminal-status';
    const filename = document.createElement('span');
    filename.textContent = ` ${currentFile} `;
    const position = document.createElement('span');
    position.textContent = `${cursorLine + 1},${cursorColumn + 1} `;
    status.append(filename, position);
    screen.append(status);
    screen.scrollTop = 0;
    prompt.textContent = '-- NORMAL --';
    input.placeholder = 'h j k l w b · :q to quit';
    input.setAttribute('aria-label', 'Vim normal mode. Use h j k l and w b to move, colon commands to navigate files');
  };
  const openFile = (name) => {
    if (!Object.hasOwn(files, name)) {
      add(`vim: ${name}: no such file`, 'alert');
      drawShell();
      return;
    }
    currentFile = name;
    cursorLine = 0;
    cursorColumn = 0;
    mode = 'vim';
    input.value = '';
    drawVim();
  };
  const changeFile = (name) => {
    if (!Object.hasOwn(files, name)) {
      add(`E484: Can't open file ${name}`, 'alert');
      mode = 'vim';
      drawVim();
      return;
    }
    currentFile = name;
    cursorLine = 0;
    cursorColumn = 0;
    mode = 'vim';
    input.value = '';
    drawVim();
  };
  const runVimCommand = (raw) => {
    const [command, ...args] = raw.trim().split(/\s+/);
    if (command === 'q' || command === 'q!') {
      mode = 'shell';
      input.value = '';
      drawShell();
    } else if (command === 'wq') {
      mode = 'shell';
      input.value = '';
      drawShell();
      add('Read-only portfolio files; no changes written.', 'dim');
      drawShell();
    } else if (command === 'e' && args[0]) {
      changeFile(args[0]);
    } else if (command === 'next' || command === 'n') {
      const names = Object.keys(files);
      changeFile(names[(names.indexOf(currentFile) + 1) % names.length]);
    } else if (command === 'prev' || command === 'N') {
      const names = Object.keys(files);
      changeFile(names[(names.indexOf(currentFile) - 1 + names.length) % names.length]);
    } else if (command === 'help') {
      mode = 'vim';
      drawVim();
    } else {
      mode = 'vim';
      drawVim();
    }
  };
  const moveLine = (delta) => {
    cursorLine = Math.max(0, Math.min(files[currentFile].length - 1, cursorLine + delta));
    cursorColumn = Math.min(cursorColumn, (files[currentFile][cursorLine] || '').length);
    drawVim();
  };
  const moveWord = (direction) => {
    const lines = files[currentFile];
    let line = cursorLine;
    let column = cursorColumn;
    const isWord = (char) => /[A-Za-z0-9_]/.test(char || '');
    if (direction > 0) {
      const current = lines[line] || '';
      if (isWord(current[column])) while (column < current.length && isWord(current[column])) column++;
      while (line < lines.length) {
        const text = lines[line] || '';
        while (column < text.length && !isWord(text[column])) column++;
        if (column < text.length) break;
        line++;
        column = 0;
      }
    } else {
      if (column > 0) column--;
      else if (line > 0) { line--; column = Math.max(0, (lines[line] || '').length - 1); }
      while (line >= 0) {
        const text = lines[line] || '';
        while (column >= 0 && !isWord(text[column])) column--;
        if (column >= 0) {
          while (column > 0 && isWord(text[column - 1])) column--;
          break;
        }
        line--;
        if (line >= 0) column = (lines[line] || '').length - 1;
      }
      if (line < 0) { line = 0; column = 0; }
    }
    cursorLine = Math.max(0, Math.min(lines.length - 1, line));
    cursorColumn = Math.max(0, Math.min((lines[cursorLine] || '').length, column));
    drawVim();
  };
  const runShell = (raw) => {
    const command = raw.trim();
    if (!command) return drawShell();
    history.push(command);
    historyIndex = history.length;
    add(command, 'command');
    const [verb, ...args] = command.split(/\s+/);
    if (verb === 'help') {
      add('Commands: ls, cat <file>, vim <file>, clear, whoami, neofetch');
      add('Files: work.md  hackathons.md  about.md  contact.md', 'accent');
      add('In vim: h/j/k/l, w/b, gg, G, :e <file>, :next, :prev, :q');
    } else if (verb === 'ls') {
      add('work.md   hackathons.md   about.md   contact.md', 'good');
    } else if (verb === 'cat') {
      const name = args[0];
      if (Object.hasOwn(files, name)) files[name].forEach(line => add(line));
      else add(`cat: ${name || 'missing filename'}: no such file`, 'alert');
    } else if (verb === 'vim' || verb === 'vi') {
      if (args[0]) return openFile(args[0]);
      add('usage: vim <file.md>', 'alert');
    } else if (verb === 'whoami') {
      add('Aditya Sutar · developer · Pune, India');
    } else if (verb === 'neofetch') {
      add('      /\\_/\\', 'accent');
      add('     ( o.o )      Aditya Sutar');
      add('      > ^ <       Full-stack developer');
      add('                    Pune, India');
      add('                    Backend · AI · distributed systems', 'good');
    } else if (verb === 'clear') {
      transcript.length = 0;
    } else {
      add(`${verb}: command not found (try 'help')`, 'alert');
    }
    input.value = '';
    drawShell();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (mode === 'shell') return runShell(input.value);
    if (mode === 'vim-command') {
      const command = input.value.replace(/^:/, '');
      input.value = '';
      return runVimCommand(command);
    }
    if (mode === 'vim-search') {
      const query = input.value.replace(/^\//, '').toLowerCase();
      input.value = '';
      mode = 'vim';
      if (query) {
        const found = files[currentFile].findIndex((line, index) => index > cursorLine && line.toLowerCase().includes(query));
        if (found >= 0) cursorLine = found;
      }
      return drawVim();
    }
  });

  input.addEventListener('keydown', (event) => {
    if (mode === 'shell') {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        historyIndex = Math.max(0, historyIndex - 1);
        input.value = history[historyIndex] || '';
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        historyIndex = Math.min(history.length, historyIndex + 1);
        input.value = history[historyIndex] || '';
      }
      return;
    }
    if (mode === 'vim-command' || mode === 'vim-search') {
      if (event.key === 'Escape') {
        event.preventDefault();
        mode = 'vim';
        input.value = '';
        drawVim();
      }
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      input.value = '';
    } else if (event.key === ':' || event.key === '/') {
      event.preventDefault();
      mode = event.key === ':' ? 'vim-command' : 'vim-search';
      input.value = event.key;
      input.placeholder = event.key === ':' ? 'q / e <file> / next / prev' : 'search';
      prompt.textContent = event.key === ':' ? ':' : '/';
      input.setSelectionRange(1, 1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runVimCommand(input.value.replace(/^:/, ''));
    } else if (event.key === 'j' || event.key === 'ArrowDown') {
      event.preventDefault(); moveLine(1);
    } else if (event.key === 'k' || event.key === 'ArrowUp') {
      event.preventDefault(); moveLine(-1);
    } else if (event.key === 'h' || event.key === 'ArrowLeft') {
      event.preventDefault(); cursorColumn = Math.max(0, cursorColumn - 1); drawVim();
    } else if (event.key === 'l' || event.key === 'ArrowRight') {
      event.preventDefault(); cursorColumn = Math.min((files[currentFile][cursorLine] || '').length, cursorColumn + 1); drawVim();
    } else if (event.key === 'w') {
      event.preventDefault(); moveWord(1);
    } else if (event.key === 'b') {
      event.preventDefault(); moveWord(-1);
    } else if (event.key === 'G') {
      event.preventDefault(); cursorLine = files[currentFile].length - 1; cursorColumn = 0; drawVim();
    } else if (event.key === 'g') {
      event.preventDefault();
      if (pendingG) { cursorLine = 0; cursorColumn = 0; pendingG = false; drawVim(); }
      else pendingG = true;
    } else if (event.key === 'd' && event.ctrlKey) {
      event.preventDefault(); moveLine(8);
    } else if (event.key === 'u' && event.ctrlKey) {
      event.preventDefault(); moveLine(-8);
    } else if (event.key === 'c' && event.ctrlKey) {
      event.preventDefault(); mode = 'shell'; input.value = ''; drawShell();
    } else if (event.key.length === 1) {
      pendingG = false;
    }
  });

  add('Welcome. This little terminal is read-only.', 'good');
  add("Try 'help' to see what's here, or run 'ls'.", 'dim');
  drawShell();
}
