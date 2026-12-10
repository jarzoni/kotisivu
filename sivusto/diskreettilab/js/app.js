import { buildTaskBank, icons, topics } from './data.js';
import {
  calculateStats,
  checkAnswer,
  convertBase,
  decodeTwosComplement,
  formatNumber,
  setOperation,
  solveLinear,
  solveQuadratic,
  toFloat32Bits,
  toOnesComplement,
  toSignMagnitude,
  toTwosComplement,
  toUnsignedBits,
  truthValue
} from './quiz-engine.js';

const STORAGE_KEY = 'diskreettilab-progress-v1';

const defaultProgress = () => ({
  attempts: 0,
  correct: 0,
  topics: Object.fromEntries(topics.map(topic => [topic.id, { attempts: 0, correct: 0 }])),
  studied: [],
  visitDates: []
});

const loadProgress = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const base = defaultProgress();
    if (!saved || typeof saved !== 'object') return base;
    return {
      ...base,
      ...saved,
      topics: Object.fromEntries(topics.map(topic => [topic.id, { ...base.topics[topic.id], ...(saved.topics?.[topic.id] || {}) }]))
    };
  } catch {
    return defaultProgress();
  }
};

const state = {
  view: location.hash.slice(1) || 'opiskele',
  progress: loadProgress(),
  selectedTopic: 'all',
  selectedDifficulty: 'kaikki',
  allTasks: [],
  sessionTasks: [],
  sessionAnswers: new Map(),
  sessionCorrect: 0,
  sessionTotal: 0,
  openTopic: null
};

function todayKey() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function registerVisit() {
  const dates = new Set(state.progress.visitDates || []);
  dates.add(todayKey());
  state.progress.visitDates = [...dates].sort().slice(-90);
  saveProgress();
}

function getStreak() {
  const dates = new Set(state.progress.visitDates || []);
  let cursor = new Date();
  let streak = 0;
  for (let index = 0; index < 365; index += 1) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`;
    if (!dates.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function topicById(id) {
  return topics.find(topic => topic.id === id);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function accuracyFor(topicId) {
  const item = state.progress.topics[topicId];
  return item.attempts ? Math.round((item.correct / item.attempts) * 100) : 0;
}

function renderTopicGrid() {
  const target = document.querySelector('#study-topic-grid');
  target.innerHTML = topics.map((topic, index) => {
    const progress = accuracyFor(topic.id);
    return `
      <article class="topic-card" role="button" tabindex="0" data-open-topic="${topic.id}" style="--card-accent:${topic.color};--card-soft:${topic.soft}">
        <div class="topic-card-top">
          <span class="topic-icon">${icons[topic.id]}</span>
          <span class="topic-index">0${index + 1}</span>
        </div>
        <h3>${topic.name}</h3>
        <p>${topic.description}</p>
        <div class="topic-meta"><span>●</span> ${topic.lessons} oppituntia · ${topic.duration}</div>
        <div class="topic-progress" style="--progress:${progress}" aria-label="Onnistumisprosentti ${progress}"><strong>${progress}%</strong></div>
      </article>`;
  }).join('');
}

function renderStudyDetail(topicId) {
  const topic = topicById(topicId);
  if (!topic) return;
  state.openTopic = topicId;
  if (!state.progress.studied.includes(topicId)) {
    state.progress.studied.push(topicId);
    saveProgress();
  }

  const detail = document.querySelector('#study-detail');
  detail.hidden = false;
  detail.innerHTML = `
    <div class="detail-shell" style="--detail-color:${topic.color}">
      <div class="detail-header">
        <div class="detail-header-main">
          <span class="topic-icon">${icons[topic.id]}</span>
          <div><h2>${topic.name}</h2><p>${topic.description}</p></div>
        </div>
        <button class="close-detail" type="button" aria-label="Sulje aihe">✕</button>
      </div>
      <div class="detail-tabs" role="tablist" aria-label="Oppitunnin osat">
        <button class="detail-tab active" type="button" data-lesson-tab="theory" role="tab" aria-selected="true">Ydinasiat</button>
        <button class="detail-tab" type="button" data-lesson-tab="examples" role="tab" aria-selected="false">Ratkaistut esimerkit</button>
        <button class="detail-tab" type="button" data-lesson-tab="tool" role="tab" aria-selected="false">Kokeile itse</button>
      </div>
      <div class="detail-content">
        <div class="lesson-pane active" data-lesson-pane="theory">
          <p class="lesson-lead">${topic.lead}</p>
          <div class="concept-grid">
            ${topic.concepts.map((concept, index) => `
              <article class="concept-card">
                <h3><span>${index + 1}</span>${concept.title}</h3>
                <p>${concept.text}</p>
                ${concept.math ? `<div class="math-block">${concept.math}</div>` : ''}
              </article>`).join('')}
          </div>
        </div>
        <div class="lesson-pane" data-lesson-pane="examples">
          <p class="lesson-lead">Seuraa ratkaisun rakennetta. Jokainen askel perustuu aiemmin opittuun sääntöön.</p>
          ${topic.examples.map(example => `
            <article class="example-card">
              <div class="example-question">${example.question}</div>
              <ol class="example-steps">${example.steps.map((step, index) => `<li><span>${index + 1}</span><div>${step}</div></li>`).join('')}</ol>
              <div class="example-answer">${example.answer}</div>
            </article>`).join('')}
        </div>
        <div class="lesson-pane" data-lesson-pane="tool">
          ${renderInteractiveTool(topic.tool)}
        </div>
      </div>
    </div>`;

  attachToolHandlers(topic.tool);
  requestAnimationFrame(() => detail.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

function renderInteractiveTool(tool) {
  if (tool === 'equations') return `
    <div class="tool-shell">
      <h3>Yhtälöratkaisin</h3>
      <p>Muuta kertoimia ja tarkkaile ratkaisujen määrää. Valitse yhtälön aste.</p>
      <div class="segmented" id="equation-mode" style="max-width:340px;margin-bottom:20px;grid-template-columns:1fr 1fr">
        <button class="active" type="button" data-mode="linear" style="grid-column:auto">1. aste</button>
        <button type="button" data-mode="quadratic">2. aste</button>
      </div>
      <div id="linear-form" class="tool-form">
        <div class="form-field"><label for="lin-a">a</label><input id="lin-a" type="number" value="3" /></div>
        <span style="padding-bottom:10px">x +</span>
        <div class="form-field"><label for="lin-b">b</label><input id="lin-b" type="number" value="5" /></div>
        <span style="padding-bottom:10px">=</span>
        <div class="form-field"><label for="lin-c">c</label><input id="lin-c" type="number" value="20" /></div>
        <button class="button primary" id="solve-linear" type="button">Ratkaise</button>
      </div>
      <div id="quadratic-form" class="tool-form" hidden>
        <div class="form-field"><label for="quad-a">a</label><input id="quad-a" type="number" value="1" /></div><span style="padding-bottom:10px">x² +</span>
        <div class="form-field"><label for="quad-b">b</label><input id="quad-b" type="number" value="-5" /></div><span style="padding-bottom:10px">x +</span>
        <div class="form-field"><label for="quad-c">c</label><input id="quad-c" type="number" value="6" /></div><span style="padding-bottom:10px">= 0</span>
        <button class="button primary" id="solve-quadratic" type="button">Ratkaise</button>
      </div>
      <div class="tool-result" id="equation-result"><strong>3x + 5 = 20</strong><p>x = 5. Kokeile seuraavaksi omia kertoimia.</p></div>
    </div>`;

  if (tool === 'numbers') return `
    <div class="tool-shell">
      <h3>Kantamuunnin</h3>
      <p>Syötä kokonais- tai murtoluku ja valitse lähtö- sekä kohdekanta väliltä 2–36. Desimaalierottimeksi käy pilkku tai piste.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="base-value">Muunnettava luku</label><input id="base-value" value="10,011" autocomplete="off" /></div>
        <div class="form-field"><label for="base-from">Kannasta</label><select id="base-from"><option value="2">2 · binääri</option><option value="8">8 · oktaali</option><option value="10">10 · desimaali</option><option value="16">16 · heksa</option></select></div>
        <div class="form-field"><label for="base-to">Kantaan</label><select id="base-to"><option value="10">10 · desimaali</option><option value="2">2 · binääri</option><option value="8">8 · oktaali</option><option value="16">16 · heksa</option></select></div>
        <button class="button primary" id="convert-base" type="button">Muunna</button>
      </div>
      <div class="tool-result" id="base-result"><strong>10,011₂ = 2,375₁₀</strong><p>Paikka-arvot: 2 + 0,25 + 0,125.</p></div>

      <div class="tool-divider"></div>
      <h3 class="tool-subtitle">8-bitin kokonaislukukone</h3>
      <p>Vertaa saman kokonaisluvun etumerkittömän, etumerkki-itseisarvon sekä yhden ja kahden komplementin esityksiä.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="integer-value">Kokonaisluku</label><input id="integer-value" type="number" value="-45" min="-128" max="255" /></div>
        <button class="button primary" id="encode-integer" type="button">Esitä bitteinä</button>
      </div>
      <div class="encoding-grid" id="integer-encodings"></div>

      <div class="tool-divider"></div>
      <h3 class="tool-subtitle">IEEE 754 · 32-bittinen liukuluku</h3>
      <p>Tutki merkkibitin, 8-bittisen eksponentin ja 23-bittisen mantissan muodostamaa esitystä.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="float-value">Desimaaliluku</label><input id="float-value" value="1,5" /></div>
        <button class="button primary" id="encode-float" type="button">Näytä kentät</button>
      </div>
      <div class="float-fields" id="float-fields"></div>
      <div class="math-block" style="margin-bottom:0"><strong>Epätarkkuuskoe:</strong> selaimessa 0,1 + 0,2 = <span id="float-demo">${0.1 + 0.2}</span></div>
    </div>`;

  if (tool === 'sets') return `
    <div class="tool-shell">
      <h3>Joukko-operaattori</h3>
      <p>Kirjoita alkiot pilkuilla eroteltuna ja valitse operaatio.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="set-a">Joukko A</label><input id="set-a" value="1, 2, 3, 4" /></div>
        <div class="form-field wide"><label for="set-b">Joukko B</label><input id="set-b" value="3, 4, 5" /></div>
        <div class="form-field wide"><label for="set-operation">Operaatio</label><select id="set-operation"><option value="union">A ∪ B · yhdiste</option><option value="intersection">A ∩ B · leikkaus</option><option value="differenceAB">A ∖ B · erotus</option><option value="differenceBA">B ∖ A · erotus</option></select></div>
        <button class="button primary" id="calculate-set" type="button">Laske</button>
      </div>
      <div class="tool-result" id="set-result"><strong>A ∪ B = {1, 2, 3, 4, 5}</strong><p>Yhdisteessä kukin alkio esiintyy vain kerran.</p></div>
      <div class="venn-visual" id="venn-visual" data-operation="union" aria-label="Venn-diagrammi valitusta joukko-operaatiosta"><div class="venn-circle a">A</div><div class="venn-circle b">B</div><div class="venn-overlap"></div></div>
      <p class="venn-caption" id="venn-caption">Yhdiste värittää molempien joukkojen alueet.</p>
    </div>`;

  if (tool === 'logic') return `
    <div class="tool-shell">
      <h3>Totuustaulugeneraattori</h3>
      <p>Valitse operaattori ja vertaa sen neljää mahdollista syöteyhdistelmää.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="logic-operation">Operaattori</label><select id="logic-operation"><option value="and">p ∧ q · JA</option><option value="or">p ∨ q · TAI</option><option value="implication">p → q · implikaatio</option><option value="equivalence">p ↔ q · ekvivalenssi</option><option value="xor">p ⊕ q · poissulkeva TAI</option></select></div>
      </div>
      <div class="tool-result" id="truth-table"></div>
    </div>`;

  return `
    <div class="tool-shell">
      <h3>Aineiston tunnusluvut</h3>
      <p>Syötä numeeriset havainnot pilkuilla eroteltuna.</p>
      <div class="tool-form">
        <div class="form-field wide"><label for="stats-values">Havainnot</label><input id="stats-values" value="2, 3, 3, 6, 11" /></div>
        <button class="button primary" id="calculate-stats" type="button">Analysoi</button>
      </div>
      <div class="tool-result" id="stats-result"></div>
      <div class="visual-bar-chart" id="stats-chart" aria-label="Aineiston pylväskaavio"></div>
    </div>`;
}

function attachToolHandlers(tool) {
  if (tool === 'equations') {
    document.querySelector('#equation-mode').addEventListener('click', event => {
      const button = event.target.closest('[data-mode]');
      if (!button) return;
      document.querySelectorAll('#equation-mode button').forEach(item => item.classList.toggle('active', item === button));
      document.querySelector('#linear-form').hidden = button.dataset.mode !== 'linear';
      document.querySelector('#quadratic-form').hidden = button.dataset.mode !== 'quadratic';
    });
    document.querySelector('#solve-linear').addEventListener('click', () => {
      const a = Number(document.querySelector('#lin-a').value);
      const b = Number(document.querySelector('#lin-b').value);
      const c = Number(document.querySelector('#lin-c').value);
      const result = solveLinear(a, b, c);
      const target = document.querySelector('#equation-result');
      const equation = `${a}x ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${c}`;
      if (result.kind === 'one') target.innerHTML = `<strong>${equation}</strong><p>x = ${formatNumber(result.x)}. Tarkistus: ${a} · ${formatNumber(result.x)} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${c}.</p>`;
      else if (result.kind === 'infinite') target.innerHTML = `<strong>Identtisesti tosi</strong><p>Yhtälö toteutuu kaikilla x:n arvoilla.</p>`;
      else if (result.kind === 'none') target.innerHTML = `<strong>Ei ratkaisua</strong><p>Muuttujan kerroin on 0, mutta puolet eivät ole yhtä suuret.</p>`;
      else target.innerHTML = '<strong>Tarkista kertoimet</strong><p>Syötä jokaiseen kenttään luku.</p>';
    });
    document.querySelector('#solve-quadratic').addEventListener('click', () => {
      const a = Number(document.querySelector('#quad-a').value);
      const b = Number(document.querySelector('#quad-b').value);
      const c = Number(document.querySelector('#quad-c').value);
      const result = solveQuadratic(a, b, c);
      const target = document.querySelector('#equation-result');
      if (result.kind === 'invalid') target.innerHTML = '<strong>Tarkista kertoimet</strong><p>Kertoimen a täytyy olla muu kuin nolla.</p>';
      else if (result.kind === 'none-real') target.innerHTML = `<strong>D = ${formatNumber(result.discriminant)} &lt; 0</strong><p>Yhtälöllä ei ole reaalisia ratkaisuja.</p>`;
      else target.innerHTML = `<strong>D = ${formatNumber(result.discriminant)}</strong><p>${result.roots.length === 1 ? 'Kaksinkertainen juuri' : 'Juuret'}: ${result.roots.map(value => `x = ${formatNumber(value)}`).join(' tai ')}.</p>`;
    });
  }

  if (tool === 'numbers') {
    const groupBits = bits => bits ? bits.match(/.{1,4}/g).join(' ') : 'ei mahdu tähän esitykseen';
    const renderIntegerEncodings = () => {
      const value = Number(document.querySelector('#integer-value').value);
      const encodings = [
        ['Etumerkitön', toUnsignedBits(value)],
        ['Etumerkki-itseisarvo', toSignMagnitude(value)],
        ['Yhden komplementti', toOnesComplement(value)],
        ['Kahden komplementti', toTwosComplement(value)]
      ];
      document.querySelector('#integer-encodings').innerHTML = encodings.map(([label, bits]) => `
        <div class="encoding-card ${bits ? '' : 'unavailable'}"><span>${label}</span><strong>${groupBits(bits)}</strong>${label === 'Kahden komplementti' && bits ? `<small>Tulkinta takaisin: ${decodeTwosComplement(bits)}</small>` : ''}</div>`).join('');
    };

    const renderFloatFields = () => {
      const raw = document.querySelector('#float-value').value.trim();
      const normalized = raw.toLocaleLowerCase('fi') === 'nan' ? 'NaN' : raw.replace(',', '.');
      const result = toFloat32Bits(normalized);
      const target = document.querySelector('#float-fields');
      if (!result) {
        target.innerHTML = '<div class="tool-result"><strong>Tarkista syöte</strong><p>Syötä luku, Infinity tai NaN.</p></div>';
        return;
      }
      const stored = Number.isFinite(result.storedValue) ? result.storedValue.toPrecision(10) : String(result.storedValue);
      target.innerHTML = `
        <div class="float-field sign"><span>Merkki · 1 bitti</span><strong>${result.sign}</strong></div>
        <div class="float-field exponent"><span>Eksponentti · 8 bittiä</span><strong>${groupBits(result.exponent)}</strong></div>
        <div class="float-field mantissa"><span>Mantissa · 23 bittiä</span><strong>${groupBits(result.mantissa)}</strong></div>
        <p>Tallennettu 32-bittinen arvo: <strong>${escapeHtml(stored)}</strong></p>`;
    };

    document.querySelector('#convert-base').addEventListener('click', () => {
      const value = document.querySelector('#base-value').value;
      const from = document.querySelector('#base-from').value;
      const to = document.querySelector('#base-to').value;
      const converted = convertBase(value, from, to);
      document.querySelector('#base-result').innerHTML = converted === null
        ? '<strong>Muunnos ei onnistu</strong><p>Tarkista, että kaikki numerot ovat sallittuja valitussa lähtökannassa.</p>'
        : `<strong>${escapeHtml(value.toUpperCase())}<sub>${from}</sub> = ${escapeHtml(converted.replace('.', ','))}<sub>${to}</sub></strong><p>${converted.endsWith('…') ? 'Esitys jatkuu: tulos näytetään 16 numeron tarkkuudella.' : 'Arvo säilyy samana, vain sen esitystapa muuttuu.'}</p>`;
    });
    document.querySelector('#encode-integer').addEventListener('click', renderIntegerEncodings);
    document.querySelector('#encode-float').addEventListener('click', renderFloatFields);
    renderIntegerEncodings();
    renderFloatFields();
  }

  if (tool === 'sets') {
    document.querySelector('#calculate-set').addEventListener('click', () => {
      const parse = value => value.split(/[,;]+/).map(item => item.trim()).filter(Boolean);
      const a = parse(document.querySelector('#set-a').value);
      const b = parse(document.querySelector('#set-b').value);
      const operation = document.querySelector('#set-operation').value;
      const symbols = { union: 'A ∪ B', intersection: 'A ∩ B', differenceAB: 'A ∖ B', differenceBA: 'B ∖ A' };
      const captions = {
        union: 'Yhdiste värittää molempien joukkojen alueet.',
        intersection: 'Leikkaus korostaa joukkojen yhteisen alueen.',
        differenceAB: 'Erotuksessa A ∖ B korostuu vain A:n oma alue.',
        differenceBA: 'Erotuksessa B ∖ A korostuu vain B:n oma alue.'
      };
      const result = setOperation(a, b, operation);
      document.querySelector('#set-result').innerHTML = `<strong>${symbols[operation]} = ${result.length ? `{${result.map(escapeHtml).join(', ')}}` : '∅'}</strong><p>Kardinaliteetti on ${result.length}.</p>`;
      document.querySelector('#venn-visual').dataset.operation = operation;
      document.querySelector('#venn-caption').textContent = captions[operation];
    });
  }

  if (tool === 'logic') {
    const renderTruthTable = () => {
      const select = document.querySelector('#logic-operation');
      const operator = select.value;
      const symbols = { and: 'p ∧ q', or: 'p ∨ q', implication: 'p → q', equivalence: 'p ↔ q', xor: 'p ⊕ q' };
      const rows = [[true, true], [true, false], [false, true], [false, false]];
      document.querySelector('#truth-table').innerHTML = `
        <table style="width:100%;border-collapse:collapse;text-align:center">
          <thead><tr><th style="padding:8px;border-bottom:1px solid var(--line)">p</th><th style="padding:8px;border-bottom:1px solid var(--line)">q</th><th style="padding:8px;border-bottom:1px solid var(--line)">${symbols[operator]}</th></tr></thead>
          <tbody>${rows.map(([p, q]) => `<tr><td style="padding:8px">${p ? 'T' : 'E'}</td><td>${q ? 'T' : 'E'}</td><td style="font-weight:800;color:${truthValue(p, q, operator) ? 'var(--green)' : 'var(--red)'}">${truthValue(p, q, operator) ? 'T' : 'E'}</td></tr>`).join('')}</tbody>
        </table>`;
    };
    document.querySelector('#logic-operation').addEventListener('change', renderTruthTable);
    renderTruthTable();
  }

  if (tool === 'statistics') {
    const renderStats = () => {
      const values = document.querySelector('#stats-values').value.split(/[,;\s]+/).map(value => Number(value.replace(',', '.'))).filter(Number.isFinite);
      const stats = calculateStats(values);
      const result = document.querySelector('#stats-result');
      const chart = document.querySelector('#stats-chart');
      if (!stats) {
        result.innerHTML = '<strong>Ei havaintoja</strong><p>Syötä vähintään yksi numeerinen arvo.</p>';
        chart.innerHTML = '';
        return;
      }
      result.innerHTML = `<strong>n = ${stats.count} · keskiarvo ${formatNumber(stats.mean)} · mediaani ${formatNumber(stats.median)}</strong><p>Moodi: ${stats.modes.length ? stats.modes.map(value => formatNumber(value)).join(', ') : 'ei yksikäsitteistä moodia'} · vaihteluväli ${formatNumber(stats.min)}–${formatNumber(stats.max)}</p>`;
      const maxFrequency = Math.max(...stats.frequencies.values());
      chart.innerHTML = [...stats.frequencies].map(([value, frequency]) => `<div class="visual-bar" style="height:${Math.max(12, frequency / maxFrequency * 120)}px" title="Arvo ${value}: ${frequency} havaintoa"><span>${escapeHtml(value)}</span></div>`).join('');
    };
    document.querySelector('#calculate-stats').addEventListener('click', renderStats);
    renderStats();
  }
}

function makeGeneratedTasks() {
  const generated = [];
  const time = Date.now();

  const x = randomInt(-8, 10, [0]);
  const a = randomInt(2, 9);
  const b = randomInt(-12, 12);
  const c = a * x + b;
  generated.push({
    id: `gen-eq-${time}`, topic: 'equations', difficulty: 'perusteet',
    prompt: `Ratkaise arvottu yhtälö ${a}x ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${c}.`,
    type: 'numeric', correct: x,
    hint: `Vähennä ensin ${b >= 0 ? b : `(${b})`} molemmilta puolilta ja jaa sitten ${a}:lla.`,
    solution: `${a}x = ${c - b}, joten x = ${x}.`
  });

  const decimal = randomInt(18, 127);
  generated.push({
    id: `gen-num-${time}`, topic: 'numbers', difficulty: 'perusteet',
    prompt: `Muunna arvottu desimaaliluku ${decimal}₁₀ binääriluvuksi. Kirjoita vain bitit.`,
    type: 'text', correct: decimal.toString(2),
    hint: 'Etsi lukuun sisältyvät kahden potenssit tai käytä toistuvaa kahdella jakoa.',
    solution: `${decimal}₁₀ = ${decimal.toString(2)}₂.`
  });

  const universe = shuffle([1, 2, 3, 4, 5, 6, 7, 8]);
  const setA = universe.slice(0, 4).sort((m, n) => m - n);
  const setB = universe.slice(2, 6).sort((m, n) => m - n);
  const useIntersection = Math.random() > .5;
  const setAnswer = setOperation(setA, setB, useIntersection ? 'intersection' : 'union').map(String);
  generated.push({
    id: `gen-set-${time}`, topic: 'sets', difficulty: 'perusteet',
    prompt: `A = {${setA.join(', ')}} ja B = {${setB.join(', ')}}. Laske ${useIntersection ? 'A ∩ B' : 'A ∪ B'}.`,
    type: 'set', correct: setAnswer, placeholder: 'esim. {1, 2}',
    hint: useIntersection ? 'Ota mukaan vain molemmissa joukoissa olevat alkiot.' : 'Ota mukaan kaikki eri alkiot molemmista joukoista.',
    solution: `${useIntersection ? 'A ∩ B' : 'A ∪ B'} = {${setAnswer.join(', ')}}.`
  });

  const p = Math.random() > .5;
  const q = Math.random() > .5;
  const ops = [['and', 'p ∧ q'], ['or', 'p ∨ q'], ['implication', 'p → q'], ['equivalence', 'p ↔ q']];
  const [operator, symbol] = ops[randomInt(0, ops.length - 1)];
  const logicAnswer = truthValue(p, q, operator) ? 'true' : 'false';
  generated.push({
    id: `gen-logic-${time}`, topic: 'logic', difficulty: 'perusteet',
    prompt: `Arvottu totuusarvotehtävä: p = ${p ? 'tosi' : 'epätosi'} ja q = ${q ? 'tosi' : 'epätosi'}. Mikä on ${symbol}?`,
    type: 'mc', correct: logicAnswer,
    choices: [['true', 'Tosi'], ['false', 'Epätosi']],
    hint: operator === 'implication' ? 'Implikaatio on epätosi vain muodossa tosi → epätosi.' : 'Palauta mieleen operaattorin totuusehto.',
    solution: `${symbol} on näillä arvoilla ${logicAnswer === 'true' ? 'tosi' : 'epätosi'}.`
  });

  const statsValues = Array.from({ length: 5 }, () => randomInt(1, 10));
  const mean = statsValues.reduce((sum, value) => sum + value, 0) / statsValues.length;
  generated.push({
    id: `gen-stat-${time}`, topic: 'statistics', difficulty: 'perusteet',
    prompt: `Laske arvotun aineiston ${statsValues.join(', ')} keskiarvo.`,
    type: 'numeric', correct: mean, tolerance: 1e-6,
    hint: 'Laske havaintojen summa ja jaa viidellä.',
    solution: `(${statsValues.join(' + ')}) / 5 = ${formatNumber(mean)}.`
  });
  return generated;
}

function randomInt(min, max, excluded = []) {
  let value;
  do value = Math.floor(Math.random() * (max - min + 1)) + min;
  while (excluded.includes(value));
  return value;
}

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

function availableTasks() {
  return state.allTasks.filter(taskItem =>
    (state.selectedTopic === 'all' || taskItem.topic === state.selectedTopic) &&
    (state.selectedDifficulty === 'kaikki' || taskItem.difficulty === state.selectedDifficulty)
  );
}

function buildSession() {
  state.allTasks = [...buildTaskBank(), ...makeGeneratedTasks()];
  const matching = availableTasks();
  const size = Math.min(state.selectedTopic === 'all' ? 10 : 8, matching.length);
  state.sessionTasks = shuffle(matching).slice(0, size);
  state.sessionAnswers.clear();
  state.sessionCorrect = 0;
  state.sessionTotal = 0;
  renderTasks();
  updateSessionScore();
}

function renderPracticeFilters() {
  const target = document.querySelector('#practice-topic-filters');
  target.innerHTML = `
    <button class="topic-filter active" type="button" data-topic-filter="all" style="--filter-accent:var(--ink);--filter-soft:#edf2f7"><span class="filter-dot"></span>Kaikki aihealueet</button>
    ${topics.map(topic => `<button class="topic-filter" type="button" data-topic-filter="${topic.id}" style="--filter-accent:${topic.color};--filter-soft:${topic.soft}"><span class="filter-dot"></span>${topic.shortName}</button>`).join('')}`;
}

function renderTasks() {
  const target = document.querySelector('#task-list');
  document.querySelector('#task-result-count').textContent = state.sessionTasks.length;
  if (!state.sessionTasks.length) {
    target.innerHTML = '<div class="empty-state"><strong>Ei tehtäviä näillä rajauksilla.</strong><br>Valitse toinen aihe tai vaikeustaso.</div>';
    return;
  }
  target.innerHTML = state.sessionTasks.map((taskItem, index) => renderTask(taskItem, index)).join('');
}

function renderTask(taskItem, index) {
  const topic = topicById(taskItem.topic);
  const choices = taskItem.choices ? `
    <div class="choice-list" data-choice-list>
      ${taskItem.choices.map(([value, label], choiceIndex) => `
        <label class="choice-option">
          <input type="${taskItem.type === 'multi' ? 'checkbox' : 'radio'}" name="answer-${taskItem.id}" value="${escapeHtml(value)}" />
          <span class="choice-marker">${String.fromCharCode(65 + choiceIndex)}</span><span>${label}</span>
        </label>`).join('')}
    </div>` : `
      <div class="answer-row">
        <input class="answer-input" type="text" inputmode="${taskItem.type === 'numeric' ? 'decimal' : 'text'}" autocomplete="off" placeholder="${escapeHtml(taskItem.placeholder || 'Kirjoita vastauksesi')}" aria-label="Vastaus tehtävään ${index + 1}" />
        <button class="button primary check-answer" type="button">Tarkista</button>
      </div>`;

  return `
    <article class="task-card" data-task-id="${taskItem.id}" style="--task-accent:${topic.color}">
      <div class="task-head">
        <div class="task-topic"><span></span>${topic.shortName.toLocaleUpperCase('fi')}</div>
        <span class="difficulty-badge ${taskItem.difficulty}">${taskItem.difficulty === 'perusteet' ? 'Perusteet' : 'Soveltava'}</span>
      </div>
      <div class="task-body">
        <p class="task-prompt"><span class="task-number">${index + 1}.</span>${taskItem.prompt}</p>
        ${taskItem.note ? `<p class="task-note">${taskItem.note}</p>` : ''}
        ${choices}
        <div class="task-actions">
          ${taskItem.choices ? '<button class="button primary check-answer" type="button">Tarkista</button>' : ''}
          <button class="hint-button" type="button">Näytä vihje</button>
        </div>
        <div class="hint-box" hidden><strong>Vihje:</strong> ${taskItem.hint}</div>
        <div class="feedback" hidden></div>
      </div>
    </article>`;
}

function readTaskValue(card, taskItem) {
  if (taskItem.type === 'multi') return [...card.querySelectorAll('input:checked')].map(input => input.value);
  if (taskItem.choices) return card.querySelector('input:checked')?.value ?? '';
  return card.querySelector('.answer-input')?.value ?? '';
}

function answerIsEmpty(taskItem, value) {
  return taskItem.type === 'multi' ? value.length === 0 : String(value).trim() === '';
}

function handleAnswer(card) {
  const taskItem = state.sessionTasks.find(item => item.id === card.dataset.taskId);
  if (!taskItem || card.classList.contains('correct')) return;
  const value = readTaskValue(card, taskItem);
  if (answerIsEmpty(taskItem, value)) {
    showToast('Valitse tai kirjoita vastaus ennen tarkistusta.');
    return;
  }
  const correct = checkAnswer(taskItem, value);
  state.sessionTotal += 1;
  if (correct) state.sessionCorrect += 1;
  state.sessionAnswers.set(taskItem.id, { value, correct });

  state.progress.attempts += 1;
  state.progress.correct += correct ? 1 : 0;
  state.progress.topics[taskItem.topic].attempts += 1;
  state.progress.topics[taskItem.topic].correct += correct ? 1 : 0;
  saveProgress();

  card.classList.toggle('correct', correct);
  card.classList.toggle('incorrect', !correct);
  const feedback = card.querySelector('.feedback');
  feedback.hidden = false;
  feedback.className = `feedback ${correct ? 'correct' : 'incorrect'}`;
  feedback.innerHTML = correct
    ? `<strong>✓ Oikein!</strong><p>${taskItem.solution}</p>`
    : `<strong>✕ Ei vielä.</strong><p>${taskItem.solution} Voit korjata vastauksesi ja yrittää uudelleen.</p>`;
  if (correct) {
    card.querySelectorAll('input').forEach(input => { input.disabled = true; });
    card.querySelector('.check-answer').disabled = true;
    card.querySelector('.check-answer').textContent = 'Ratkaistu';
  }
  updateSessionScore();
  renderTopicGrid();
}

function updateSessionScore() {
  document.querySelector('#session-correct').textContent = state.sessionCorrect;
  document.querySelector('#session-total').textContent = state.sessionTotal;
  const percentage = state.sessionTotal ? (state.sessionCorrect / state.sessionTotal) * 100 : 0;
  document.querySelector('#session-progress').style.width = `${percentage}%`;
}

function renderProgress() {
  document.querySelector('#total-correct').textContent = state.progress.correct;
  document.querySelector('#total-attempts').textContent = state.progress.attempts;
  document.querySelector('#accuracy-rate').textContent = state.progress.attempts ? `${Math.round(state.progress.correct / state.progress.attempts * 100)} %` : '—';
  document.querySelector('#topics-opened').textContent = `${state.progress.studied.length}/5`;
  document.querySelector('#topic-progress-list').innerHTML = topics.map(topic => {
    const item = state.progress.topics[topic.id];
    const accuracy = accuracyFor(topic.id);
    return `
      <div class="progress-row" style="--row-accent:${topic.color}">
        <div class="progress-topic-name"><span class="topic-icon" style="color:${topic.color};background:${topic.soft}">${icons[topic.id]}</span>${topic.shortName}</div>
        <div class="progress-track" aria-label="${topic.shortName}: ${accuracy} prosenttia"><span style="width:${accuracy}%"></span></div>
        <div class="progress-value"><strong>${accuracy} %</strong><small>${item.correct}/${item.attempts} oikein</small></div>
      </div>`;
  }).join('');
}

function showView(view) {
  if (!['opiskele', 'harjoittele', 'edistyminen'].includes(view)) view = 'opiskele';
  state.view = view;
  document.querySelectorAll('.app-view').forEach(element => element.classList.toggle('active', element.id === `view-${view}`));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.view === view));
  document.querySelector('#main-nav').classList.remove('open');
  document.querySelector('#mobile-menu').setAttribute('aria-expanded', 'false');
  history.replaceState(null, '', `#${view}`);
  if (view === 'edistyminen') renderProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let toastTimer;
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) showView(viewButton.dataset.view);

  const openTopic = event.target.closest('[data-open-topic]');
  if (openTopic) renderStudyDetail(openTopic.dataset.openTopic);

  if (event.target.closest('.close-detail')) {
    document.querySelector('#study-detail').hidden = true;
    state.openTopic = null;
  }

  const lessonTab = event.target.closest('[data-lesson-tab]');
  if (lessonTab) {
    const shell = lessonTab.closest('.detail-shell');
    shell.querySelectorAll('.detail-tab').forEach(tab => {
      const active = tab === lessonTab;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    shell.querySelectorAll('.lesson-pane').forEach(pane => pane.classList.toggle('active', pane.dataset.lessonPane === lessonTab.dataset.lessonTab));
  }

  const scrollButton = event.target.closest('[data-scroll]');
  if (scrollButton) document.querySelector(`#${scrollButton.dataset.scroll}`)?.scrollIntoView({ behavior: 'smooth' });

  const filter = event.target.closest('[data-topic-filter]');
  if (filter) {
    state.selectedTopic = filter.dataset.topicFilter;
    document.querySelectorAll('[data-topic-filter]').forEach(button => button.classList.toggle('active', button === filter));
    buildSession();
  }

  const difficulty = event.target.closest('[data-difficulty]');
  if (difficulty) {
    state.selectedDifficulty = difficulty.dataset.difficulty;
    document.querySelectorAll('[data-difficulty]').forEach(button => button.classList.toggle('active', button === difficulty));
    buildSession();
  }

  const choice = event.target.closest('.choice-option');
  if (choice) {
    const input = choice.querySelector('input');
    requestAnimationFrame(() => {
      const list = choice.closest('.choice-list');
      list.querySelectorAll('.choice-option').forEach(option => option.classList.toggle('selected', option.querySelector('input').checked));
    });
  }

  const checkButton = event.target.closest('.check-answer');
  if (checkButton) handleAnswer(checkButton.closest('.task-card'));

  const hintButton = event.target.closest('.hint-button');
  if (hintButton) {
    const hint = hintButton.closest('.task-body').querySelector('.hint-box');
    hint.hidden = !hint.hidden;
    hintButton.textContent = hint.hidden ? 'Näytä vihje' : 'Piilota vihje';
  }
});

document.addEventListener('keydown', event => {
  const card = event.target.closest('[data-open-topic]');
  if (card && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    renderStudyDetail(card.dataset.openTopic);
  }
  if (event.key === 'Enter' && event.target.matches('.answer-input')) {
    handleAnswer(event.target.closest('.task-card'));
  }
});

document.querySelector('#mobile-menu').addEventListener('click', event => {
  const nav = document.querySelector('#main-nav');
  const open = nav.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});

document.querySelector('#new-session').addEventListener('click', () => {
  buildSession();
  showToast('Uusi tehtäväsarja arvottu. Mukana on myös tuoreita lukuja.');
  document.querySelector('.practice-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#reset-practice').addEventListener('click', () => {
  state.sessionAnswers.clear();
  state.sessionCorrect = 0;
  state.sessionTotal = 0;
  renderTasks();
  updateSessionScore();
  showToast('Tämän sarjan vastaukset nollattiin.');
});

document.querySelector('#clear-progress').addEventListener('click', () => {
  if (!confirm('Haluatko varmasti tyhjentää kaiken tälle laitteelle tallennetun edistymisen?')) return;
  state.progress = defaultProgress();
  registerVisit();
  renderProgress();
  renderTopicGrid();
  document.querySelector('#streak-count').textContent = getStreak();
  showToast('Edistyminen tyhjennettiin.');
});

renderTopicGrid();
renderPracticeFilters();
registerVisit();
document.querySelector('#streak-count').textContent = getStreak();
document.querySelector('#hero-task-count').textContent = `${buildTaskBank().length}+`;
buildSession();
showView(state.view);
