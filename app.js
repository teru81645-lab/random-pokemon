const rollBtn      = document.getElementById('rollBtn');
const placeholder  = document.getElementById('placeholder');
const pokemonEl    = document.getElementById('pokemon');
const loadingEl    = document.getElementById('loading');
const numberEl     = document.getElementById('number');
const spriteEl     = document.getElementById('sprite');
const nameEl       = document.getElementById('name');
const typesEl      = document.getElementById('types');
const statsEl      = document.getElementById('stats');
const heightEl     = document.getElementById('height');
const weightEl     = document.getElementById('weight');

const TOTAL_POKEMON = 1010;

const STAT_LABELS = {
  hp:              'HP',
  attack:          'こうげき',
  defense:         'ぼうぎょ',
  'special-attack':'とくこう',
  'special-defense':'とくぼう',
  speed:           'すばやさ',
};

async function fetchRandomPokemon() {
  rollBtn.disabled = true;
  placeholder.classList.add('hidden');
  pokemonEl.classList.add('hidden');
  loadingEl.classList.remove('hidden');

  const id = Math.floor(Math.random() * TOTAL_POKEMON) + 1;

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderPokemon(data);
  } catch (e) {
    loadingEl.classList.add('hidden');
    placeholder.classList.remove('hidden');
    placeholder.querySelector('p').textContent = '読み込みに失敗しました 😢';
  } finally {
    rollBtn.disabled = false;
  }
}

function renderPokemon(data) {
  numberEl.textContent = `#${String(data.id).padStart(3, '0')}`;
  nameEl.textContent   = data.name;
  heightEl.textContent = `${(data.height / 10).toFixed(1)} m`;
  weightEl.textContent = `${(data.weight / 10).toFixed(1)} kg`;

  const sprite =
    data.sprites.other?.['official-artwork']?.front_default ||
    data.sprites.front_default;
  spriteEl.src = sprite;
  spriteEl.alt = data.name;

  typesEl.innerHTML = data.types
    .map(t => `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`)
    .join('');

  statsEl.innerHTML = data.stats.map(s => {
    const label = STAT_LABELS[s.stat.name] || s.stat.name;
    const val   = s.base_stat;
    const pct   = Math.min(100, Math.round(val / 255 * 100));
    const cls   = val >= 100 ? 'high' : val >= 60 ? 'med' : 'low';
    return `
      <div class="stat-row">
        <span class="stat-label">${label}</span>
        <div class="stat-bar-bg">
          <div class="stat-bar ${cls}" style="width:${pct}%"></div>
        </div>
        <span class="stat-val">${val}</span>
      </div>`;
  }).join('');

  loadingEl.classList.add('hidden');
  pokemonEl.classList.remove('hidden');
}

rollBtn.addEventListener('click', fetchRandomPokemon);
