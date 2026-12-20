(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const screens = ['home', 'levels', 'play', 'result'];
  const STORAGE_KEY = 'mindbreak-v2-progress';
  const gameMeta = {
    circuit: { title: 'Wirewalk', type: 'SPATIAL · ROUTING', description: 'Rotate the broken circuit. Get the signal home.', instruction: 'Tap a pipe tile to rotate it clockwise. Line up every piece from START to EXIT.', levels: ['First connection', 'Around the bend', 'Cross currents', 'The long way', 'Switchback', 'Full circuit'] },
    case: { title: 'Little Case Files', type: 'LOGIC · DEDUCTION', description: 'Three people. Three clues. One answer that fits.', instruction: 'Use the clues to match each item with the person who took it.', levels: ['The missing key', 'Gallery mix-up', 'The rainy afternoon', 'After-hours access', 'The campsite puzzle', 'The last envelope'] },
    pattern: { title: 'Pattern Breaker', type: 'PATTERNS · PERCEPTION', description: 'Find the rule hiding in the grid. Then break it.', instruction: 'Study how the rows and columns change. Choose what belongs in the empty square.', levels: ['One step at a time', 'Double take', 'Turn the corner', 'Square things', 'Letter logic', 'Keep the rhythm'] },
    word: { title: 'Word Relay', type: 'WORDS · FLEXIBILITY', description: 'Change one letter at a time. Find the way across.', instruction: 'Change exactly one letter to move from the start word to the finish word.', levels: ['Cold to warm', 'Sand to west', 'Lamp to bike', 'Hate to part', 'Mind to wall', 'East to boat'] }
  };
  const cases = [
    { story: 'A key, a map and a coin were found after a tiny museum event. Three visitors each took exactly one item.', people: ['Mira', 'Dev', 'Ish'], items: ['Key', 'Map', 'Coin'], solution: ['Mira', 'Dev', 'Ish'], clues: ['Dev left with the map.', 'Mira did not take the coin.', 'Ish did not take the key.'] },
    { story: 'A camera, a ticket and a scarf went missing from the theatre lobby. Each person left with one thing.', people: ['Ari', 'Noah', 'Zoya'], items: ['Camera', 'Ticket', 'Scarf'], solution: ['Zoya', 'Ari', 'Noah'], clues: ['Noah had the scarf.', 'Ari did not take the camera.', 'Zoya did not take the ticket.'] },
    { story: 'A badge, a notebook and an umbrella were mixed up at the studio door. Match each item to its owner.', people: ['Ravi', 'Leah', 'Omar'], items: ['Badge', 'Notebook', 'Umbrella'], solution: ['Omar', 'Ravi', 'Leah'], clues: ['Leah had the umbrella.', 'Ravi did not take the badge.', 'Omar did not take the notebook.'] },
    { story: 'Someone left with a keycard, a pair of gloves and a receipt after the building closed.', people: ['Inez', 'Pavel', 'Sana'], items: ['Keycard', 'Gloves', 'Receipt'], solution: ['Sana', 'Inez', 'Pavel'], clues: ['Pavel had the receipt.', 'Inez did not take the keycard.', 'Sana did not take the gloves.'] },
    { story: 'A compass, a lantern and a rope were packed by three campers. One item per camper. Who packed what?', people: ['Theo', 'Uma', 'Jin'], items: ['Compass', 'Lantern', 'Rope'], solution: ['Uma', 'Jin', 'Theo'], clues: ['Uma packed the compass.', 'Theo did not take the lantern.', 'Jin did not take the rope.'] },
    { story: 'A ticket, a camera and a sealed letter were collected from the train station lost-property desk.', people: ['Maya', 'Eli', 'Nico'], items: ['Ticket', 'Camera', 'Letter'], solution: ['Maya', 'Nico', 'Eli'], clues: ['Eli had the letter.', 'Maya did not take the camera.', 'Nico did not take the ticket.'] }
  ];
  const patterns = [
    { cells: ['1','2','3','2','3','4','3','4'], answer: '5', options: ['4','5','6','7'], why: 'Each step to the right or down adds 1. The missing corner is 5.' },
    { cells: ['2','4','8','3','6','12','4','8'], answer: '16', options: ['12','14','16','18'], why: 'Each row doubles as it moves right. The last row is 4, 8, 16.' },
    { cells: ['↑','→','↓','→','↓','←','↓','←'], answer: '↑', options: ['↑','→','↓','←'], why: 'The arrow turns 90° clockwise at each step. The sequence wraps back to up.' },
    { cells: ['1','4','9','4','9','16','9','16'], answer: '25', options: ['20','24','25','36'], why: 'These are square numbers: 1, 4, 9, 16, 25. Each row continues the sequence.' },
    { cells: ['A','C','E','B','D','F','C','E'], answer: 'G', options: ['F','G','H','I'], why: 'Read across each row: skip one letter each time. The final row is C, E, G.' },
    { cells: ['3','6','9','6','9','12','9','12'], answer: '15', options: ['13','14','15','18'], why: 'Each row increases by 3 from left to right. The missing value is 15.' }
  ];
  const wordPaths = [
    ['COLD','CORD','CARD','WARD','WARM'],
    ['SAND','BAND','BEND','BENT','BEST','WEST'],
    ['LAMP','LIMP','LIME','LIKE','BIKE'],
    ['HATE','HARE','CARE','CART','PART'],
    ['MIND','MILD','WILD','WILL','WALL'],
    ['EAST','FAST','CAST','COST','COAT','BOAT']
  ];
  const wordBank = [...new Set(wordPaths.flat().concat(['BOLD','BOND','BARD','HARD','WAND','SEND','TEND','TENT','REST','TEST','BUST','DUST','DART','DARK','MARK','PARK','PORK','FORK','FIRM','FIRE','FIVE','DIVE','DOVE','LOVE','HOVE','HAVE','CAVE','CANE','SANE','SAME','GAME','GATE','LATE','MATE','MADE','MODE','MILE','PILE','PILL','WILL','WELL','WALL','WAIL','TAIL','TALL','TELL','BELL','BALL','BAIL','BAKE','BIKE','LIKE','LINE','MINE','WINE','WANE','LAND','LEND','LENT','BENT','BEST','VEST','WEST','COST','MOST','MIST','LIST','LOST','LAST','CAST','CART','PART','PORT','SORT','SORE','CORE','CARE','HARE','HAND','BAND','BEND','SENT','WENT','WANT','WART','WARM','FORM','FARM','LARK','LACK','PACK','MARS','MATS','CATS','COTS','COAT','BOAT','GOAT','FAST','PAST','EAST','EASY','EARN','BARN','BARK','BANK','SANK','SAND','MEND','MIND','MILD','WILD','WILT','HELL','HELP','HELD','HEAD','HEAL','TEAL','CAMP','DAMP','LAMB','LINT','LILT','LIPS','GOLD','HOLD','SOLD','COLT','WORD','LORD','CORK','CORN','WARE','WORM','HARM','WARN','HANG','RENT','WELT','WETS','LUMP','LISP','LITE','DIME','TIME','HIKE','BILE','BITE','HAZE','RATE','BARE','CASE','CARS','CANT','CASK','MAST','PACT','FALL','WALK','WIND','KIND','BIND','MILK','WIDE','MILL','FIST','POST','MOAT','BOOT','LAPS']))];
  const circuitPaths = [
    { n: 4, path: [0,1,2,6,10,11,15] },
    { n: 4, path: [0,4,5,6,10,14,15] },
    { n: 4, path: [0,1,5,9,10,11,15] },
    { n: 5, path: [0,1,2,3,8,13,18,19,24] },
    { n: 5, path: [0,5,6,7,12,17,22,23,24] },
    { n: 5, path: [0,1,6,11,12,13,18,23,24] }
  ];
  let progress = loadProgress();
  let currentGame = 'circuit', currentLevel = 1, currentDaily = false;
  let moves = 0, mistakes = 0, hints = 0, best = 0, undoAction = null, gameState = null, toastTimer = null, rng = Math.random;
  let dailySeed = 0;

  function loadProgress() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; } }
  function saveProgress() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { notify('Progress could not be saved on this device.'); } }
  function completed(id) { return progress[id]?.completed || 0; }
  function showScreen(name) { screens.forEach(id => $('#' + id).classList.toggle('active', id === name)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function notify(message) { const node = $('#toast'); node.textContent = message; node.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove('show'), 2200); }
  function seededRandom(seed) { let x = seed >>> 0; return () => { x += 0x6D2B79F5; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function dayStamp() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
  function dayNumber() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) / 86400000); }
  function updateHome() { const total = Object.values(progress).reduce((sum, item) => sum + (item.completed || 0), 0); $('#totalCompleted').textContent = total; }
  function updateStats() { $('#statMoves').textContent = moves; $('#undoButton').disabled = !undoAction; }
  function setUndo(fn) { undoAction = fn; updateStats(); }
  function scoreNow() { return Math.max(10, 100 - mistakes * 12 - hints * 12 - Math.max(0, moves - (gameState?.optimal || 0)) * 2); }
  function gameLevels(id) { return gameMeta[id].levels; }
  function setGame(id) {
    if (!gameMeta[id]) return;
    currentGame = id; currentDaily = false;
    $('#levelEyebrow').textContent = gameMeta[id].type;
    $('#levelTitle').textContent = gameMeta[id].title;
    $('#levelDescription').textContent = gameMeta[id].description;
    renderLevels(); showScreen('levels');
  }
  function renderLevels() {
    const done = completed(currentGame), host = $('#levelList');
    $('#levelProgress').textContent = `${done} / 6 cleared`; host.replaceChildren();
    gameLevels(currentGame).forEach((name, i) => {
      const n = i + 1, unlocked = n <= Math.min(6, done + 1), isDone = n <= done;
      const button = document.createElement('button'); button.type = 'button'; button.className = 'level-card' + (isDone ? ' done' : ''); button.disabled = !unlocked;
      button.innerHTML = `<span class="lv-no">LEVEL ${String(n).padStart(2,'0')} ${isDone ? '✓' : ''}</span><strong>${name}</strong><small>${isDone ? 'Cleared · replay anytime' : unlocked ? 'Ready when you are' : 'Complete the level before this one'}</small>`;
      button.addEventListener('click', () => startLevel(n, false)); host.appendChild(button);
    });
  }
  function startDaily() {
    const index = ((dayNumber() % 4) + 4) % 4;
    const ids = ['circuit','case','pattern','word'];
    const id = ids[index], level = ((dayNumber() % 6) + 6) % 6 + 1;
    currentGame = id; currentDaily = true;
    dailySeed = Number(dayStamp().replaceAll('-','')) + index * 991;
    rng = seededRandom(dailySeed);
    startLevel(level, true);
  }
  function startLevel(level, daily = false) {
    currentLevel = Math.max(1, Math.min(6, level)); currentDaily = daily;
    if (daily) rng = seededRandom(dailySeed); else rng = Math.random;
    moves = 0; mistakes = 0; hints = 0; undoAction = null; gameState = null;
    best = progress[currentGame]?.best?.[currentLevel] || 0;
    $('#playingLevel').textContent = `${daily ? 'DAILY' : 'LEVEL'} ${String(currentLevel).padStart(2,'0')}`;
    $('#playCategory').textContent = gameMeta[currentGame].type;
    $('#playTitle').textContent = gameMeta[currentGame].title;
    $('#playInstruction').textContent = gameMeta[currentGame].instruction;
    $('#statLevel').textContent = String(currentLevel).padStart(2,'0');
    $('#statBest').textContent = best ? best : '—';
    $('#toolbarNote').textContent = daily ? 'TODAY’S PUZZLE · NO TIMER' : 'A LITTLE THINKING. NO TIMER.';
    showScreen('play');
    ({ circuit: playCircuit, case: playCase, pattern: playPattern, word: playWord })[currentGame]();
    updateStats();
  }
  function finish(detail) {
    const score = scoreNow();
    if (!progress[currentGame]) progress[currentGame] = { completed: 0, best: {} };
    if (!currentDaily) progress[currentGame].completed = Math.max(progress[currentGame].completed || 0, currentLevel);
    progress[currentGame].best = progress[currentGame].best || {};
    progress[currentGame].best[currentLevel] = Math.max(progress[currentGame].best[currentLevel] || 0, score);
    saveProgress();
    $('#resultTitle').textContent = score >= 90 ? 'Nicely untangled.' : score >= 70 ? 'That clicked.' : 'You got there.';
    $('#resultCopy').textContent = detail;
    $('#resultScore').textContent = score;
    $('#resultDetail').textContent = `${gameMeta[currentGame].title} · ${currentDaily ? 'Daily detour' : `Level ${currentLevel}`}`;
    $('#resultStars').textContent = score >= 90 ? '✦ ✦ ✦' : score >= 65 ? '✦ ✦ ◦' : '✦ ◦ ◦';
    $('#nextLevel').hidden = currentDaily || currentLevel >= 6;
    renderLevels(); updateHome(); showScreen('result');
  }
  function shuffle(array) { const out = [...array]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }
  function stageNote(text) { const p = document.createElement('p'); p.className = 'stage-note'; p.textContent = text; return p; }

  // WIREWALK — rotate connected pipe segments into one continuous route.
  function rotateConnections(connections, turns) { return connections.map(d => (d + turns) % 4).sort((a,b) => a-b); }
  function glyphFor(connections) {
    const key = [...connections].sort((a,b) => a-b).join(',');
    return ({ '0':'↑', '1':'→', '2':'↓', '3':'←', '0,1':'└', '1,2':'┌', '2,3':'┐', '0,3':'┘', '0,2':'│', '1,3':'─' })[key] || '·';
  }
  function pathConnections(path, i, n) {
    const index = path[i], prev = i > 0 ? path[i-1] : null, next = i < path.length-1 ? path[i+1] : null;
    const dirs = [];
    [prev,next].filter(v => v !== null).forEach(other => {
      const delta = other - index;
      dirs.push(delta === -n ? 0 : delta === 1 ? 1 : delta === n ? 2 : 3);
    });
    return dirs.sort((a,b) => a-b);
  }
  function tileAligned(tile) {
    return rotateConnections(tile.target, tile.rotation).join(',') === tile.target.join(',');
  }
  function turnsToAlign(tile) {
    for (let t = 0; t < 4; t++) {
      if (rotateConnections(tile.target, (tile.rotation + t) % 4).join(',') === tile.target.join(',')) return t;
    }
    return 0;
  }
  function makeCircuit() {
    const spec = circuitPaths[currentLevel-1], tiles = {};
    spec.path.forEach((index,i) => {
      const target = pathConnections(spec.path,i,spec.n);
      tiles[index] = { target, rotation: Math.floor(rng()*4) };
    });
    if (spec.path.every(i => tileAligned(tiles[i]))) tiles[spec.path[2]].rotation = (tiles[spec.path[2]].rotation + 1) % 4;
    const optimal = spec.path.reduce((sum,i) => sum + turnsToAlign(tiles[i]), 0);
    return { n: spec.n, path: spec.path, tiles, optimal };
  }
  function playCircuit() {
    gameState = makeCircuit();
    renderCircuit();
  }
  function renderCircuit() {
    const state = gameState, grid = document.createElement('div'); grid.className = 'circuit-grid'; grid.style.gridTemplateColumns = `repeat(${state.n},1fr)`;
    const pathSet = new Set(state.path), start = state.path[0], end = state.path[state.path.length-1];
    for (let i=0;i<state.n*state.n;i++) {
      if (!pathSet.has(i)) { const blank = document.createElement('div'); blank.className = 'circuit-tile empty'; blank.setAttribute('aria-hidden','true'); grid.appendChild(blank); continue; }
      const tile = state.tiles[i], btn = document.createElement('button'); btn.type = 'button'; btn.className = 'circuit-tile' + (i===start?' start':'') + (i===end?' end':'');
      const connections = rotateConnections(tile.target,tile.rotation); btn.setAttribute('aria-label', `${i===start?'Start tile':i===end?'Exit tile':'Pipe tile'}, rotate ${tile.rotation} quarter turns`);
      const glyph = document.createElement('span'); glyph.className = 'pipe-glyph'; glyph.textContent = glyphFor(connections); btn.appendChild(glyph);
      if (i===start || i===end) { const label=document.createElement('span'); label.className='tile-label'; label.textContent=i===start?'START':'EXIT'; btn.appendChild(label); }
      btn.addEventListener('click', () => {
        const before = tile.rotation; setUndo(() => { tile.rotation = before; moves = Math.max(0,moves-1); renderCircuit(); updateStats(); });
        tile.rotation = (tile.rotation + 1) % 4; moves++; renderCircuit(); updateStats();
        if (state.path.every(cell => tileAligned(state.tiles[cell]))) finish(`Every piece lines up. The signal made it through in ${moves} turns.`);
      });
      grid.appendChild(btn);
    }
    const legend = document.createElement('div'); legend.className='circuit-legend'; legend.innerHTML='<span><i class="legend-dot"></i> SIGNAL IN</span><span><i class="legend-dot exit"></i> SIGNAL OUT</span>';
    $('#gameStage').replaceChildren(grid,stageNote('Tap a lit tile to turn it clockwise. Empty squares are just breathing room.'),legend);
  }

  // LITTLE CASE FILES — a compact one-to-one deduction puzzle.
  function playCase() {
    const data = cases[currentLevel-1], host = document.createElement('div'); host.className='case-wrap';
    const story = document.createElement('div'); story.className='case-story'; story.textContent=data.story;
    const clues = document.createElement('ul'); clues.className='clue-list'; data.clues.forEach(text => { const li=document.createElement('li'); li.textContent=text; clues.appendChild(li); });
    const table = document.createElement('table'); table.className='case-table'; table.innerHTML='<thead><tr><th>ITEM</th><th>WHO TOOK IT?</th></tr></thead>';
    const body=document.createElement('tbody'); gameState={ data, selections:{}, optimal:data.items.length };
    data.items.forEach((item,index) => {
      const tr=document.createElement('tr'), label=document.createElement('td'); label.textContent=item;
      const td=document.createElement('td'), select=document.createElement('select'); select.setAttribute('aria-label',`Who took the ${item}?`);
      const empty=document.createElement('option'); empty.value=''; empty.textContent='Choose a person'; select.appendChild(empty);
      data.people.forEach(person => { const option=document.createElement('option'); option.value=person; option.textContent=person; select.appendChild(option); });
      select.addEventListener('change',()=>{ const old=gameState.selections[index]||''; setUndo(()=>{select.value=old; if(old)gameState.selections[index]=old;else delete gameState.selections[index];moves=Math.max(0,moves-1);updateStats();}); if(select.value)gameState.selections[index]=select.value;else delete gameState.selections[index];moves++;updateStats(); });
      td.appendChild(select);tr.append(label,td);body.appendChild(tr);
    });
    table.appendChild(body);
    const check=document.createElement('button');check.type='button';check.className='check-button';check.textContent='Check my deduction →';
    check.addEventListener('click',()=>{
      const chosen=data.items.map((_,i)=>gameState.selections[i]||'');
      if(chosen.some(x=>!x)){notify('Match all three items before checking.');return;}
      if(new Set(chosen).size!==3){mistakes++;notify('Each person took one item. No repeats.');return;}
      if(chosen.every((person,i)=>person===data.solution[i])) finish('Case closed. Every clue points to exactly one person.');
      else { mistakes++; notify('Not quite. Re-read the clues and try another combination.'); }
      updateStats();
    });
    host.append(story,clues,table,check);$('#gameStage').replaceChildren(host);
  }

  // PATTERN BREAKER — visual matrix completion.
  function playPattern() {
    const data=patterns[currentLevel-1],wrap=document.createElement('div');wrap.className='word-wrap';
    const matrix=document.createElement('div');matrix.className='matrix-grid';
    data.cells.forEach((value,i)=>{const cell=document.createElement('div');cell.className='matrix-cell';cell.textContent=value;matrix.appendChild(cell);});
    const missing=document.createElement('div');missing.className='matrix-cell missing';missing.textContent='?';matrix.appendChild(missing);
    const prompt=document.createElement('p');prompt.className='pattern-question';prompt.textContent='What belongs in the empty square?';
    const choices=document.createElement('div');choices.className='choice-grid';gameState={data,optimal:1,hinted:false};
    shuffle(data.options).forEach(value=>{const b=document.createElement('button');b.type='button';b.className='choice-button';b.textContent=value;b.addEventListener('click',()=>{
      if(b.disabled)return;
      if(value===data.answer){b.style.borderColor='var(--lime)';b.style.color='var(--lime)';choices.querySelectorAll('button').forEach(x=>x.disabled=true);moves++;setTimeout(()=>finish(data.why),250);}
      else {mistakes++;b.disabled=true;b.style.opacity='.38';notify('Not that one. Look across and down.');updateStats();}
    });choices.appendChild(b);});
    wrap.append(matrix,prompt,choices);$('#gameStage').replaceChildren(wrap);
  }

  // WORD RELAY — move along a one-letter-at-a-time word ladder.
  function oneLetterApart(a,b) { if(a.length!==b.length)return false; let diff=0; for(let i=0;i<a.length;i++)if(a[i]!==b[i])diff++;return diff===1; }
  function wordOptions(current,correct) {
    const candidates=wordBank.filter(w=>w!==correct&&w!==current&&oneLetterApart(current,w));
    return shuffle([correct,...shuffle(candidates).slice(0,3)]);
  }
  function playWord() {
    const path=wordPaths[currentLevel-1];gameState={path,step:0,optimal:path.length-1};renderWord();
  }
  function renderWord() {
    const state=gameState,wrap=document.createElement('div');wrap.className='word-wrap';
    const route=document.createElement('div');route.className='word-route';
    const start=document.createElement('span');start.className='word-endpoint';start.textContent=state.path[0];
    const arrow=document.createElement('span');arrow.className='word-arrow';arrow.textContent='··· →';
    const end=document.createElement('span');end.className='word-endpoint';end.textContent=state.path[state.path.length-1];route.append(start,arrow,end);
    const current=document.createElement('div');current.className='word-current';current.textContent=state.path[state.step];
    const prompt=document.createElement('p');prompt.className='word-prompt';prompt.textContent=`Step ${state.step+1} of ${state.path.length-1} · Change one letter`; 
    const choices=document.createElement('div');choices.className='choice-grid';
    const feedback=document.createElement('div');feedback.className='feedback-line';feedback.textContent='';
    const next=state.path[state.step+1];
    wordOptions(state.path[state.step],next).forEach(word=>{const b=document.createElement('button');b.type='button';b.className='choice-button word-choice';b.textContent=word;b.addEventListener('click',()=>{
      if(word===next){const old=state.step;setUndo(()=>{state.step=old;moves=Math.max(0,moves-1);renderWord();updateStats();});state.step++;moves++;updateStats();if(state.step===state.path.length-1)finish(`You travelled from ${state.path[0]} to ${state.path.at(-1)}, one letter at a time.`);else renderWord();}
      else {mistakes++;b.disabled=true;b.style.opacity='.35';feedback.textContent='Good word, wrong turn — try another step toward the target.';updateStats();}
    });choices.appendChild(b);});
    wrap.append(route,current,prompt,choices,feedback);$('#gameStage').replaceChildren(wrap);
  }

  function useHint() {
    hints++;
    if(currentGame==='circuit'){
      const cell=gameState.path.find(i=>!tileAligned(gameState.tiles[i]));
      if(cell===undefined){notify('The circuit is already aligned.');hints--;return;}
      const tile=gameState.tiles[cell],before=tile.rotation;setUndo(()=>{tile.rotation=before;moves=Math.max(0,moves-1);hints=Math.max(0,hints-1);renderCircuit();updateStats();});tile.rotation=0;moves++;renderCircuit();
      notify('One tile aligned. Keep following the signal.');if(gameState.path.every(i=>tileAligned(gameState.tiles[i])))finish('A nudge helped the signal find its way home.');
    } else if(currentGame==='case') {
      const i=gameState.data.solution.findIndex((person,index)=>gameState.selections[index]!==person);
      if(i<0){hints--;notify('Your matches are already correct.');return;}
      const select=$$('.case-table select')[i],old=gameState.selections[i]||'';setUndo(()=>{select.value=old;if(old)gameState.selections[i]=old;else delete gameState.selections[i];hints=Math.max(0,hints-1);moves=Math.max(0,moves-1);updateStats();});
      select.value=gameState.data.solution[i];gameState.selections[i]=gameState.data.solution[i];moves++;notify(`Hint: ${gameState.data.items[i]} belongs to ${gameState.data.solution[i]}.`);
    } else if(currentGame==='pattern') {
      if(gameState.hinted) hints--;
      else gameState.hinted=true;
      notify(gameState.data.why);
    } else {
      if(gameState.step>=gameState.path.length-1){hints--;return;}
      const old=gameState.step;setUndo(()=>{gameState.step=old;hints=Math.max(0,hints-1);moves=Math.max(0,moves-1);renderWord();updateStats();});
      const answer=gameState.path[gameState.step+1];gameState.step++;moves++;notify(`Hint: the next word is ${answer}.`);
      if(gameState.step===gameState.path.length-1)finish('You followed the word trail with a little nudge.');else renderWord();
    }
    updateStats();
  }
  function restartLevel() { startLevel(currentLevel,currentDaily); }
  async function shareResult() {
    const text=`I just took a little detour with MindBreak: ${gameMeta[currentGame].title} — ${$('#resultScore').textContent} points. Try a puzzle: ${location.href}`;
    try { if(navigator.share) await navigator.share({title:'MindBreak',text}); else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);notify('Result copied. Share it with a friend.');} else notify('Sharing is not available in this browser.'); }
    catch(error){ if(error?.name!=='AbortError') notify('Could not open sharing on this device.'); }
  }
  function setupDaily() {
    const d=new Date(),ids=['circuit','case','pattern','word'],index=((dayNumber()%4)+4)%4;
    $('#dailyDate').textContent=d.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'}).toUpperCase();
    $('#dailyTitle').textContent=['Untangle a signal.','Close a tiny case.','Find the missing piece.','Walk a word ladder.'][index];
    $('#dailyDescription').textContent=`Today's pick: ${gameMeta[ids[index]].title}. A fresh puzzle, with no clock chasing you.`;
    $('#dailyMode').textContent=`0${index+1} / 04`;
    $('#dailyPlay').addEventListener('click',startDaily);
  }

  $('.brand').addEventListener('click',event=>{event.preventDefault();showScreen('home');});
  $('#app').addEventListener('click',event=>{const card=event.target.closest('[data-game]');if(card)setGame(card.dataset.game);const nav=event.target.closest('[data-nav]');if(nav)showScreen(nav.dataset.nav);});
  $('#backToLevels').addEventListener('click',()=>{renderLevels();showScreen('levels');});
  $('#hintButton').addEventListener('click',useHint);
  $('#undoButton').addEventListener('click',()=>{if(undoAction){const fn=undoAction;undoAction=null;fn();updateStats();}});
  $('#restartButton').addEventListener('click',restartLevel);
  $('#retryLevel').addEventListener('click',restartLevel);
  $('#nextLevel').addEventListener('click',()=>startLevel(Math.min(6,currentLevel+1),false));
  $('#backArcade').addEventListener('click',()=>showScreen('home'));
  $('#shareResult').addEventListener('click',shareResult);
  $('#howButton').addEventListener('click',()=>{const panel=$('#howPanel');panel.hidden=!panel.hidden;$('#howButton').innerHTML=panel.hidden?'Why MindBreak? <span>＋</span>':'Why MindBreak? <span>−</span>';});
  $('#resetProgress').addEventListener('click',()=>{if(confirm('Reset all MindBreak progress saved on this device?')){progress={};saveProgress();updateHome();renderLevels();notify('Local progress reset. A clean slate.');}});
  $('#year').textContent=new Date().getFullYear();setupDaily();updateHome();
})();
