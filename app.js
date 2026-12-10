// ============================================================================
// Météo Locale — Open-Meteo Live Weather Webapp (zero API key required)
// ============================================================================

const WMO_MAP = {
  0:  { label: 'Ciel dégagé', icon: 'sun' },
  1:  { label: 'Majoritairement dégagé', icon: 'partly' },
  2:  { label: 'Partiellement nuageux', icon: 'partly' },
  3:  { label: 'Couvert', icon: 'cloud' },
  45: { label: 'Brouillard', icon: 'fog' },
  48: { label: 'Brouillard givrant', icon: 'fog' },
  51: { label: 'Bruine légère', icon: 'rain' },
  53: { label: 'Bruine modérée', icon: 'rain' },
  55: { label: 'Bruine dense', icon: 'rain' },
  61: { label: 'Pluie faible', icon: 'rain' },
  63: { label: 'Pluie modérée', icon: 'rain' },
  65: { label: 'Forte pluie', icon: 'rain' },
  66: { label: 'Pluie verglaçante', icon: 'rain' },
  67: { label: 'Forte pluie verglaçante', icon: 'rain' },
  71: { label: 'Neige faible', icon: 'snow' },
  73: { label: 'Neige modérée', icon: 'snow' },
  75: { label: 'Forte neige', icon: 'snow' },
  77: { label: 'Grains de neige', icon: 'snow' },
  80: { label: 'Averses légères', icon: 'rain' },
  81: { label: 'Averses modérées', icon: 'rain' },
  82: { label: 'Fortes averses', icon: 'storm' },
  85: { label: 'Averses de neige', icon: 'snow' },
  86: { label: 'Fortes averses de neige', icon: 'snow' },
  95: { label: 'Orage', icon: 'storm' },
  96: { label: 'Orage avec grêle', icon: 'storm' },
  99: { label: 'Orage violent', icon: 'storm' }
};

const PRESET_CITIES = [
  { name: 'Paris', region: 'Île-de-France, France', lat: 48.8566, lon: 2.3522 },
  { name: 'Lyon', region: 'Auvergne-Rhône-Alpes, France', lat: 45.7640, lon: 4.8357 },
  { name: 'Marseille', region: 'Provence-Alpes-Côte d’Azur, France', lat: 43.2965, lon: 5.3698 },
  { name: 'Bordeaux', region: 'Nouvelle-Aquitaine, France', lat: 44.8378, lon: -0.5792 },
  { name: 'Lille', region: 'Hauts-de-France, France', lat: 50.6292, lon: 3.0573 },
  { name: 'Toulouse', region: 'Occitanie, France', lat: 43.6047, lon: 1.4442 },
  { name: 'Strasbourg', region: 'Grand Est, France', lat: 48.5734, lon: 7.7521 },
  { name: 'Montréal', region: 'Québec, Canada', lat: 45.5017, lon: -73.5673 }
];

function weatherInfo(code) {
  return WMO_MAP[code] || { label: 'Conditions variables', icon: 'partly' };
}

function weatherSvg(type, size = 28) {
  const s = size;
  const icons = {
    sun: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="6.5" fill="var(--sun)" stroke="var(--sun)" stroke-width="1.5"/>
      <g stroke="var(--sun)" stroke-width="2" stroke-linecap="round">
        <line x1="16" y1="3.5" x2="16" y2="6.5"/><line x1="16" y1="25.5" x2="16" y2="28.5"/>
        <line x1="3.5" y1="16" x2="6.5" y2="16"/><line x1="25.5" y1="16" x2="28.5" y2="16"/>
        <line x1="7.2" y1="7.2" x2="9.3" y2="9.3"/><line x1="22.7" y1="22.7" x2="24.8" y2="24.8"/>
        <line x1="24.8" y1="7.2" x2="22.7" y2="9.3"/><line x1="9.3" y1="22.7" x2="7.2" y2="24.8"/>
      </g>
    </svg>`,
    partly: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="12.5" cy="12" r="4.5" fill="var(--sun)"/>
      <g stroke="var(--sun)" stroke-width="1.7" stroke-linecap="round">
        <line x1="12.5" y1="4" x2="12.5" y2="5.8"/><line x1="4.5" y1="12" x2="6.3" y2="12"/>
        <line x1="6.9" y1="6.4" x2="8.2" y2="7.7"/><line x1="18.1" y1="6.4" x2="16.8" y2="7.7"/>
      </g>
      <path d="M10.5 24.5h12a5 5 0 0 0 .6-9.96A6.5 6.5 0 0 0 10.6 16a4.3 4.3 0 0 0-.1 8.5Z" fill="var(--text-muted)" fill-opacity="0.22" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`,
    cloud: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9.5 23.5h13.5a5 5 0 0 0 .8-9.94A7 7 0 0 0 10.2 14.3a4.6 4.6 0 0 0-.7 9.2Z" fill="var(--text-muted)" fill-opacity="0.25" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round"/>
    </svg>`,
    rain: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9.5 20.5h13.5a4.8 4.8 0 0 0 .8-9.54A6.8 6.8 0 0 0 10.2 11.7a4.4 4.4 0 0 0-.7 8.8Z" fill="var(--text-muted)" fill-opacity="0.2" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round"/>
      <g stroke="var(--rain)" stroke-width="2" stroke-linecap="round">
        <line x1="11.5" y1="24" x2="10" y2="28"/><line x1="16.5" y1="24" x2="15" y2="28"/><line x1="21.5" y1="24" x2="20" y2="28"/>
      </g>
    </svg>`,
    storm: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9.5 20h13.5a4.8 4.8 0 0 0 .8-9.54A6.8 6.8 0 0 0 10.2 11.2a4.4 4.4 0 0 0-.7 8.8Z" fill="var(--text-muted)" fill-opacity="0.25" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M17 19.5 13.5 25h3.3l-1.3 4.5 5-6.5h-3.4l1.2-3.5Z" fill="var(--sun)"/>
    </svg>`,
    snow: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9.5 20.5h13.5a4.8 4.8 0 0 0 .8-9.54A6.8 6.8 0 0 0 10.2 11.7a4.4 4.4 0 0 0-.7 8.8Z" fill="var(--text-muted)" fill-opacity="0.2" stroke="var(--text)" stroke-width="1.7" stroke-linejoin="round"/>
      <g fill="var(--rain)">
        <circle cx="11.5" cy="25.5" r="1.5"/><circle cx="16.5" cy="27" r="1.5"/><circle cx="21.5" cy="25.5" r="1.5"/>
      </g>
    </svg>`,
    fog: `<svg width="${s}" height="${s}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <g stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round">
        <line x1="6" y1="12" x2="26" y2="12"/><line x1="8" y1="16.5" x2="24" y2="16.5"/>
        <line x1="5" y1="21" x2="22" y2="21"/><line x1="10" y1="25.5" x2="26" y2="25.5"/>
      </g>
    </svg>`
  };
  return icons[type] || icons.partly;
}

// ============================================================================
// Persistence
// ============================================================================
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore quota/storage errors
  }
}

const state = {
  unit: localStorage.getItem('meteo_unit') === 'F' ? 'F' : 'C',
  favorites: loadJson('meteo_favorites', []),
  city: loadJson('meteo_last_city', PRESET_CITIES[0]),
  weather: null,
  selectedHourIdx: 0,
  selectedDayIdx: null
};

// ============================================================================
// APIs: Open-Meteo Forecast + Open-Meteo Geocoding + Reverse Geocode
// ============================================================================
async function fetchWeather(city) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(city.lat)}&longitude=${encodeURIComponent(city.lon)}`
      + `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,surface_pressure`
      + `&hourly=temperature_2m,precipitation_probability,weather_code`
      + `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,wind_speed_10m_max,sunrise,sunset`
      + `&timezone=auto&forecast_days=7`;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Erreur API (${res.status})`);
    const data = await res.json();

    const nowHourKey = (data.current?.time || '').slice(0, 13);
    let startIdx = data.hourly.time.findIndex(t => t.startsWith(nowHourKey));
    if (startIdx < 0) startIdx = 0;

    const hourly = [];
    for (let i = startIdx; i < Math.min(startIdx + 24, data.hourly.time.length); i++) {
      const tStr = data.hourly.time[i];
      hourly.push({
        label: tStr.slice(11, 13) + 'h',
        temp: data.hourly.temperature_2m[i],
        precipProb: data.hourly.precipitation_probability?.[i] ?? 0,
        code: data.hourly.weather_code[i]
      });
    }

    const daily = data.daily.time.map((dStr, i) => ({
      date: new Date(dStr + 'T12:00:00'),
      code: data.daily.weather_code[i],
      min: Math.round(data.daily.temperature_2m_min[i]),
      max: Math.round(data.daily.temperature_2m_max[i]),
      precipProb: data.daily.precipitation_probability_max?.[i] ?? 0,
      windMax: Math.round(data.daily.wind_speed_10m_max?.[i] ?? 0),
      uvMax: Math.round(data.daily.uv_index_max?.[i] ?? 0),
      sunrise: (data.daily.sunrise?.[i] || '').slice(11, 16) || '—',
      sunset: (data.daily.sunset?.[i] || '').slice(11, 16) || '—'
    }));

    return {
      city,
      updatedAt: new Date(),
      current: {
        temp: data.current.temperature_2m,
        feelsLike: data.current.apparent_temperature,
        code: data.current.weather_code,
        humidity: Math.round(data.current.relative_humidity_2m),
        wind: Math.round(data.current.wind_speed_10m),
        pressure: Math.round(data.current.surface_pressure),
        uv: daily[0]?.uvMax ?? 0,
        precipProb: hourly[0]?.precipProb ?? 0,
        sunrise: daily[0]?.sunrise ?? '—',
        sunset: daily[0]?.sunset ?? '—'
      },
      hourly,
      daily
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function searchCities(query) {
  const q = query.trim();
  if (!q) return [];
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=fr&format=json`
  );
  if (!res.ok) return [];
  const json = await res.json();
  if (!json.results?.length) return [];
  return json.results.map(r => ({
    name: r.name,
    region: [r.admin1, r.country].filter(Boolean).join(', '),
    lat: r.latitude,
    lon: r.longitude
  }));
}

async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&localityLanguage=fr`
    );
    if (!res.ok) throw new Error();
    const d = await res.json();
    const name = d.city || d.locality || d.principalSubdivision || 'Ma position';
    const region = [d.principalSubdivision, d.countryName].filter(Boolean).join(', ');
    return { name, region, lat, lon };
  } catch {
    return { name: 'Ma position', region: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`, lat, lon };
  }
}

// ============================================================================
// Formatting helpers
// ============================================================================
function fmtTemp(c, withUnit = true) {
  const v = state.unit === 'C' ? Math.round(c) : Math.round(c * 9 / 5 + 32);
  return withUnit ? `${v}°${state.unit}` : `${v}°`;
}

function fmtWind(kmh) {
  return state.unit === 'C'
    ? `${Math.round(kmh)} km/h`
    : `${Math.round(kmh * 0.621371)} mph`;
}

function uvCategory(uv) {
  if (uv <= 2) return 'Faible';
  if (uv <= 5) return 'Modéré';
  if (uv <= 7) return 'Élevé';
  return 'Très élevé';
}

function fmtDayName(date, idx) {
  if (idx === 0) return 'Aujourd’hui';
  if (idx === 1) return 'Demain';
  const s = date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function cityKey(c) {
  return `${c.name.toLowerCase()}|${c.lat.toFixed(2)}|${c.lon.toFixed(2)}`;
}

function isFavorite(city) {
  const key = cityKey(city);
  return state.favorites.some(f => cityKey(f) === key);
}

function showNotice(msg) {
  document.getElementById('noticeText').textContent = msg;
  document.getElementById('noticeBanner').classList.remove('hidden');
}

function hideNotice() {
  document.getElementById('noticeBanner').classList.add('hidden');
}

function setStatus(text, isWarn = false) {
  document.getElementById('statusText').textContent = text;
  document.getElementById('statusDot').classList.toggle('is-warn', isWarn);
}

// ============================================================================
// Rendering
// ============================================================================
function renderQuickCities() {
  const wrap = document.getElementById('quickCities');
  const seen = new Set();
  const combined = [];

  for (const fav of state.favorites) {
    const k = cityKey(fav);
    if (!seen.has(k)) {
      seen.add(k);
      combined.push({ ...fav, isFav: true });
    }
  }
  for (const preset of PRESET_CITIES) {
    const k = cityKey(preset);
    if (!seen.has(k)) {
      seen.add(k);
      combined.push({ ...preset, isFav: false });
    }
  }

  const currentKey = cityKey(state.city);
  wrap.innerHTML = combined.map((c, idx) => {
    const active = cityKey(c) === currentKey;
    return `<button type="button" class="chip ${active ? 'is-active' : ''}" data-cidx="${idx}">
      ${c.isFav ? '<span class="chip-star" aria-hidden="true">★</span>' : ''}${escapeHtml(c.name)}
    </button>`;
  }).join('');

  wrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = combined[Number(btn.dataset.cidx)];
      if (target) loadCity(target);
    });
  });
}

function renderUnitButtons() {
  const btnC = document.getElementById('unitC');
  const btnF = document.getElementById('unitF');
  btnC.classList.toggle('is-active', state.unit === 'C');
  btnF.classList.toggle('is-active', state.unit === 'F');
  btnC.setAttribute('aria-pressed', String(state.unit === 'C'));
  btnF.setAttribute('aria-pressed', String(state.unit === 'F'));
}

function renderFavButton() {
  const favBtn = document.getElementById('favBtn');
  const fav = isFavorite(state.city);
  favBtn.classList.toggle('is-fav', fav);
  favBtn.title = fav ? 'Retirer des favoris' : 'Ajouter aux favoris';
  favBtn.setAttribute('aria-label', favBtn.title);
}

function renderHourlyChart() {
  const w = state.weather;
  if (!w || !w.hourly.length) return;

  const points = [];
  for (let i = 0; i < w.hourly.length; i += 2) {
    points.push({ ...w.hourly[i], idx: i });
  }
  if (points.length < 2) return;

  const width = 680;
  const height = 166;
  const padL = 28, padR = 28, padT = 28, padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const temps = points.map(p => state.unit === 'C' ? p.temp : p.temp * 9 / 5 + 32);
  const minT = Math.min(...temps) - 1.5;
  const maxT = Math.max(...temps) + 1.5;
  const rangeT = Math.max(1, maxT - minT);

  const coords = points.map((p, i) => ({
    x: padL + (i / (points.length - 1)) * plotW,
    y: padT + (1 - (temps[i] - minT) / rangeT) * plotH,
    p,
    tVal: Math.round(temps[i])
  }));

  let lineD = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i];
    const b = coords[i + 1];
    const cx = ((a.x + b.x) / 2).toFixed(1);
    lineD += ` C ${cx} ${a.y.toFixed(1)}, ${cx} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const rainBars = coords.map(c => {
    const h = Math.max(2, (c.p.precipProb / 100) * 30);
    return `<rect x="${(c.x - 7).toFixed(1)}" y="${(padT + plotH - h).toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="3" fill="var(--rain)" fill-opacity="0.22" />`;
  }).join('');

  const nodes = coords.map(c => {
    const active = state.selectedHourIdx === c.p.idx;
    return `<g class="chart-pt" data-hidx="${c.p.idx}" style="cursor:pointer">
      <rect x="${(c.x - 24).toFixed(1)}" y="0" width="48" height="${height}" fill="transparent" />
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${active ? 5.5 : 3.5}"
        fill="${active ? 'var(--accent)' : 'var(--surface)'}" stroke="var(--accent)" stroke-width="2" />
      <text x="${c.x.toFixed(1)}" y="${(c.y - 11).toFixed(1)}" text-anchor="middle"
        font-size="12" font-weight="${active ? '700' : '500'}"
        fill="${active ? 'var(--text)' : 'var(--text-muted)'}">${c.tVal}°</text>
      <text x="${c.x.toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle"
        font-size="12" fill="var(--text-muted)">${c.p.label}</text>
    </g>`;
  }).join('');

  document.getElementById('hourlyChartWrap').innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" width="100%" style="display:block" role="img" aria-label="Courbe des températures sur 24 heures">
      <defs>
        <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24" />
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.01" />
        </linearGradient>
      </defs>
      ${rainBars}
      <path d="${areaD}" fill="url(#tempGrad)" />
      <path d="${lineD}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" />
      ${nodes}
    </svg>`;

  document.querySelectorAll('.chart-pt').forEach(el => {
    const pick = () => {
      state.selectedHourIdx = Number(el.dataset.hidx);
      updateHourlyReadout();
      renderHourlyChart();
      highlightHourlyTile();
    };
    el.addEventListener('mouseenter', pick);
    el.addEventListener('click', pick);
  });
}

function updateHourlyReadout() {
  const h = state.weather?.hourly[state.selectedHourIdx];
  if (!h) return;
  const info = weatherInfo(h.code);
  document.getElementById('hourlyReadout').textContent =
    `${h.label} · ${fmtTemp(h.temp)} · Pluie ${h.precipProb}% · ${info.label}`;
}

function renderHourlyStrip() {
  const strip = document.getElementById('hourlyStrip');
  const items = state.weather.hourly.slice(0, 12);
  strip.innerHTML = items.map((h, i) => {
    const info = weatherInfo(h.code);
    return `<button type="button" class="hour-tile ${state.selectedHourIdx === i ? 'is-active' : ''}" data-hidx="${i}">
      <span class="hour-label tabular-nums">${i === 0 ? 'Maint.' : h.label}</span>
      ${weatherSvg(info.icon, 24)}
      <span class="hour-temp tabular-nums">${fmtTemp(h.temp, false)}</span>
      <span class="hour-rain tabular-nums">${h.precipProb}%</span>
    </button>`;
  }).join('');

  strip.querySelectorAll('.hour-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedHourIdx = Number(btn.dataset.hidx);
      updateHourlyReadout();
      highlightHourlyTile();
    });
  });
}

function highlightHourlyTile() {
  document.querySelectorAll('.hour-tile').forEach(btn => {
    btn.classList.toggle('is-active', Number(btn.dataset.hidx) === state.selectedHourIdx);
  });
}

function tempToThermalColor(celsius) {
  if (celsius <= 0) return '#38bdf8';
  if (celsius <= 7) return '#0ea5e9';
  if (celsius <= 14) return '#14b8a6';
  if (celsius <= 21) return '#eab308';
  if (celsius <= 27) return '#f97316';
  return '#ef4444';
}

function rainDropSvg() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
  </svg>`;
}

function chevronSvg() {
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6"></path>
  </svg>`;
}

// ============================================================================
// Moon Phases (Astronomical synodic cycle + crisp SVG disc)
// ============================================================================
const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON_UTC = Date.UTC(2000, 0, 6, 18, 14, 0);

function getMoonPhase(date) {
  const diffDays = (date.getTime() - KNOWN_NEW_MOON_UTC) / 86400000;
  const age = ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const phase = age / SYNODIC_MONTH;
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100);

  let name;
  let shortName;
  if (phase < 0.03 || phase >= 0.97) {
    name = 'Nouvelle lune';
    shortName = 'Nouvelle';
  } else if (phase < 0.22) {
    name = 'Premier croissant';
    shortName = '1er croiss.';
  } else if (phase < 0.28) {
    name = 'Premier quartier';
    shortName = '1er quart.';
  } else if (phase < 0.47) {
    name = 'Gibbeuse croissante';
    shortName = 'Gibb. croiss.';
  } else if (phase < 0.53) {
    name = 'Pleine lune';
    shortName = 'Pleine';
  } else if (phase < 0.72) {
    name = 'Gibbeuse décroissante';
    shortName = 'Gibb. décr.';
  } else if (phase < 0.78) {
    name = 'Dernier quartier';
    shortName = 'Dern. quart.';
  } else {
    name = 'Dernier croissant';
    shortName = 'Dern. croiss.';
  }

  const daysToFull = ((0.5 - phase + 1) % 1) * SYNODIC_MONTH;
  const daysToNew = ((1 - phase) % 1) * SYNODIC_MONTH;

  return {
    age,
    phase,
    illumination,
    name,
    shortName,
    nextFullDate: new Date(date.getTime() + daysToFull * 86400000),
    nextNewDate: new Date(date.getTime() + daysToNew * 86400000),
    daysToFull: Math.round(daysToFull),
    daysToNew: Math.round(daysToNew)
  };
}

function moonSvg(phase, size = 28, isSouthern = false) {
  const r = 12;
  let litShape = '';

  if (phase > 0.48 && phase < 0.52) {
    litShape = `<circle cx="16" cy="16" r="${r}" fill="var(--moon-lit)" />`;
  } else if (phase >= 0.02 && phase <= 0.98) {
    const angle = phase * 2 * Math.PI;
    const rx = Math.abs(Math.cos(angle)) * r;
    const isWaxing = phase < 0.5;
    const outerSweep = isWaxing ? 1 : 0;
    const innerSweep = (phase < 0.25 || (phase >= 0.5 && phase < 0.75)) ? 0 : 1;
    litShape = `<path d="M 16 4 A ${r} ${r} 0 0 ${outerSweep} 16 28 A ${rx.toFixed(2)} ${r} 0 0 ${innerSweep} 16 4 Z" fill="var(--moon-lit)" />`;
  }

  const flipAttr = isSouthern ? ' transform="scale(-1, 1) translate(-32, 0)"' : '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <g${flipAttr}>
      <circle cx="16" cy="16" r="${r}" fill="var(--moon-dark)" stroke="var(--moon-ring)" stroke-width="1" />
      ${litShape}
    </g>
  </svg>`;
}

function fmtMilestoneDate(date, daysAhead) {
  const dStr = date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  if (daysAhead <= 0) return `Aujourd’hui (${dStr})`;
  if (daysAhead === 1) return `Demain (${dStr})`;
  return `${dStr} (dans ${daysAhead} j)`;
}

function renderMoonSection() {
  const w = state.weather;
  if (!w) return;
  const isSouthern = w.city.lat < 0;
  const todayMoon = getMoonPhase(new Date());

  document.getElementById('moonHemisphere').textContent =
    isSouthern ? 'Hémisphère sud' : 'Hémisphère nord';
  document.getElementById('moonHeroIcon').innerHTML = moonSvg(todayMoon.phase, 50, isSouthern);
  document.getElementById('moonPhaseName').textContent = todayMoon.name;
  document.getElementById('moonPhaseMeta').textContent =
    `Illumination : ${todayMoon.illumination}% · Jour ${todayMoon.age.toFixed(1).replace('.', ',')} / 29,5`;
  document.getElementById('nextFullMoon').textContent =
    fmtMilestoneDate(todayMoon.nextFullDate, todayMoon.daysToFull);
  document.getElementById('nextNewMoon').textContent =
    fmtMilestoneDate(todayMoon.nextNewDate, todayMoon.daysToNew);

  const strip = document.getElementById('moonStrip');
  strip.innerHTML = w.daily.map((d, i) => {
    const m = getMoonPhase(d.date);
    const dayLabel = i === 0
      ? 'Auj.'
      : d.date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }).replace(/^\w/, c => c.toUpperCase());
    return `<div class="moon-tile ${i === 0 ? 'is-today' : ''}" title="${m.name} — Illumination ${m.illumination}%">
      <span class="moon-tile-day">${dayLabel}</span>
      ${moonSvg(m.phase, 30, isSouthern)}
      <span class="moon-tile-illum tabular-nums">${m.illumination}%</span>
      <span class="moon-tile-phase">${m.shortName}</span>
    </div>`;
  }).join('');
}

function renderDaily() {
  const list = document.getElementById('dailyList');
  const days = state.weather.daily;
  const isSouthern = state.weather.city.lat < 0;
  const weekMin = Math.min(...days.map(d => d.min));
  const weekMax = Math.max(...days.map(d => d.max));
  const span = Math.max(1, weekMax - weekMin);

  const rangeLegend = document.getElementById('dailyWeekRange');
  if (rangeLegend) {
    rangeLegend.textContent =
      `Barre colorée = écart de température du jour (min → max) sur l'échelle de la semaine (${fmtTemp(weekMin)} à ${fmtTemp(weekMax)})`;
  }

  list.innerHTML = days.map((d, i) => {
    const info = weatherInfo(d.code);
    const moon = getMoonPhase(d.date);
    const leftPct = ((d.min - weekMin) / span) * 100;
    const widthPct = Math.max(10, ((d.max - d.min) / span) * 100);
    const isOpen = state.selectedDayIdx === i;
    const grad = `linear-gradient(90deg, ${tempToThermalColor(d.min)}, ${tempToThermalColor(d.max)})`;
    const barTitle = `De ${fmtTemp(d.min)} à ${fmtTemp(d.max)} (semaine : ${fmtTemp(weekMin)} à ${fmtTemp(weekMax)})`;

    const drawerHtml = isOpen ? `
      <div class="day-drawer">
        <div class="day-drawer-item">
          <span class="day-drawer-label">Amplitude du jour</span>
          <span class="day-drawer-val tabular-nums">${fmtTemp(d.min)} → ${fmtTemp(d.max)}</span>
        </div>
        <div class="day-drawer-item">
          <span class="day-drawer-label">Vent maximal</span>
          <span class="day-drawer-val tabular-nums">${fmtWind(d.windMax)}</span>
        </div>
        <div class="day-drawer-item">
          <span class="day-drawer-label">Indice UV max</span>
          <span class="day-drawer-val tabular-nums">${d.uvMax} (${uvCategory(d.uvMax)})</span>
        </div>
        <div class="day-drawer-item">
          <span class="day-drawer-label">Lever / Coucher</span>
          <span class="day-drawer-val tabular-nums">${d.sunrise} – ${d.sunset}</span>
        </div>
        <div class="day-drawer-item">
          <span class="day-drawer-label">Phase lunaire</span>
          <span class="day-drawer-val day-drawer-moon tabular-nums">${moonSvg(moon.phase, 18, isSouthern)}${moon.name} (${moon.illumination}%)</span>
        </div>
      </div>` : '';

    return `<div class="day-item">
      <button type="button" class="day-row ${isOpen ? 'is-active' : ''}" data-didx="${i}" aria-expanded="${isOpen}">
        <span class="day-name">${fmtDayName(d.date, i)}</span>
        <span class="day-cond">
          ${weatherSvg(info.icon, 24)}
          <span class="day-cond-label">${info.label}</span>
        </span>
        <span class="day-rain ${d.precipProb === 0 ? 'is-dry' : ''} tabular-nums" title="Risque de pluie : ${d.precipProb}%">
          ${rainDropSvg()}${d.precipProb}%
        </span>
        <span class="day-range" title="${barTitle}">
          <span class="day-min tabular-nums">${fmtTemp(d.min, false)}</span>
          <span class="day-bar-track">
            <span class="day-bar-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%;background:${grad}"></span>
          </span>
          <span class="day-max tabular-nums">${fmtTemp(d.max, false)}</span>
        </span>
        <span class="day-chevron">${chevronSvg()}</span>
      </button>
      ${drawerHtml}
    </div>`;
  }).join('');

  list.querySelectorAll('.day-row').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.didx);
      state.selectedDayIdx = state.selectedDayIdx === idx ? null : idx;
      renderDaily();
    });
  });
}

function renderAll() {
  const w = state.weather;
  if (!w) return;
  const info = weatherInfo(w.current.code);
  const isSouthern = w.city.lat < 0;
  const todayMoon = getMoonPhase(new Date());

  document.getElementById('cityName').textContent = w.city.name;
  document.getElementById('cityRegion').textContent = w.city.region || '';
  document.getElementById('updatedAt').textContent =
    'Mis à jour à ' + w.updatedAt.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

  document.getElementById('heroIcon').innerHTML = weatherSvg(info.icon, 60);
  document.getElementById('currentTemp').textContent = fmtTemp(w.current.temp);
  document.getElementById('currentCondition').textContent = info.label;
  document.getElementById('feelsLike').textContent = fmtTemp(w.current.feelsLike);
  document.getElementById('todayMin').textContent = fmtTemp(w.daily[0].min, false);
  document.getElementById('todayMax').textContent = fmtTemp(w.daily[0].max, false);
  document.getElementById('precipNow').textContent = `Risque de pluie : ${w.current.precipProb}%`;

  document.getElementById('metricHumidity').textContent = `${w.current.humidity}%`;
  document.getElementById('metricWind').textContent = fmtWind(w.current.wind);
  document.getElementById('metricUv').textContent = `${w.current.uv} (${uvCategory(w.current.uv)})`;
  document.getElementById('metricPressure').textContent = `${w.current.pressure} hPa`;
  document.getElementById('metricSun').textContent = `${w.current.sunrise} / ${w.current.sunset}`;
  document.getElementById('metricMoon').innerHTML =
    `${moonSvg(todayMoon.phase, 18, isSouthern)}<span>${todayMoon.shortName} · ${todayMoon.illumination}%</span>`;

  const coordsStr = `${w.city.lat.toFixed(2)}°, ${w.city.lon.toFixed(2)}°`;
  document.getElementById('footerCoords').textContent = `${w.city.name} (${coordsStr})`;

  renderFavButton();
  renderQuickCities();
  renderUnitButtons();
  updateHourlyReadout();
  renderHourlyChart();
  renderHourlyStrip();
  renderDaily();
  renderMoonSection();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

// ============================================================================
// Actions
// ============================================================================
async function loadCity(city) {
  state.city = { name: city.name, region: city.region || '', lat: city.lat, lon: city.lon };
  saveJson('meteo_last_city', state.city);
  state.selectedHourIdx = 0;
  state.selectedDayIdx = null;

  const icon = document.getElementById('refreshIcon');
  icon.classList.add('spinning');
  setStatus('Actualisation…');

  try {
    state.weather = await fetchWeather(state.city);
    hideNotice();
    setStatus('En direct · Open-Meteo');
    renderAll();
  } catch (err) {
    setStatus('Connexion impossible', true);
    showNotice(`Impossible de récupérer la météo pour ${state.city.name}. Vérifiez votre connexion puis réessayez.`);
  } finally {
    icon.classList.remove('spinning');
  }
}

// Search & autocomplete
const searchInput = document.getElementById('citySearch');
const suggestionsEl = document.getElementById('suggestions');
let searchTimer = null;

function closeSuggestions() {
  suggestionsEl.classList.add('hidden');
  suggestionsEl.innerHTML = '';
}

async function showSuggestions(q) {
  try {
    const results = await searchCities(q);
    if (!results.length) {
      suggestionsEl.innerHTML = `<li style="padding:10px 14px;font-size:12px;color:var(--text-muted)">Aucune ville trouvée pour « ${escapeHtml(q)} »</li>`;
      suggestionsEl.classList.remove('hidden');
      return;
    }
    suggestionsEl.innerHTML = results.map((c, idx) => `
      <li>
        <button type="button" class="suggestion-btn" data-idx="${idx}">
          <span>${escapeHtml(c.name)}</span>
          <span class="suggestion-region">${escapeHtml(c.region || '')}</span>
        </button>
      </li>`).join('');
    suggestionsEl.classList.remove('hidden');

    suggestionsEl.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = results[Number(btn.dataset.idx)];
        searchInput.value = '';
        closeSuggestions();
        loadCity(picked);
      });
    });
  } catch {
    closeSuggestions();
  }
}

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  const q = searchInput.value.trim();
  if (q.length < 2) {
    closeSuggestions();
    return;
  }
  searchTimer = setTimeout(() => showSuggestions(q), 240);
});

async function submitSearch() {
  const q = searchInput.value.trim();
  if (!q) {
    searchInput.focus();
    return;
  }
  try {
    const results = await searchCities(q);
    if (results.length) {
      searchInput.value = '';
      closeSuggestions();
      loadCity(results[0]);
    } else {
      showSuggestions(q);
    }
  } catch {
    showNotice('Recherche indisponible pour le moment.');
  }
}

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    submitSearch();
  } else if (e.key === 'Escape') {
    closeSuggestions();
  }
});

document.getElementById('searchBtn').addEventListener('click', submitSearch);
document.addEventListener('click', e => {
  if (!suggestionsEl.contains(e.target) && e.target !== searchInput) closeSuggestions();
});

// Unit toggle
document.getElementById('unitC').addEventListener('click', () => {
  state.unit = 'C';
  localStorage.setItem('meteo_unit', 'C');
  renderAll();
});
document.getElementById('unitF').addEventListener('click', () => {
  state.unit = 'F';
  localStorage.setItem('meteo_unit', 'F');
  renderAll();
});

// Theme toggle
document.getElementById('themeBtn').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next = isDark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('meteo_theme', next);
});

// Favorite toggle
document.getElementById('favBtn').addEventListener('click', () => {
  const key = cityKey(state.city);
  if (isFavorite(state.city)) {
    state.favorites = state.favorites.filter(f => cityKey(f) !== key);
  } else {
    state.favorites = [state.city, ...state.favorites].slice(0, 8);
  }
  saveJson('meteo_favorites', state.favorites);
  renderFavButton();
  renderQuickCities();
});

// Refresh & Notice
document.getElementById('refreshBtn').addEventListener('click', () => loadCity(state.city));
document.getElementById('noticeClose').addEventListener('click', hideNotice);

// Geolocation
document.getElementById('geoBtn').addEventListener('click', () => {
  if (!navigator.geolocation) {
    showNotice('La géolocalisation n’est pas prise en charge par ce navigateur.');
    return;
  }
  setStatus('Localisation en cours…');
  navigator.geolocation.getCurrentPosition(
    async pos => {
      const city = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
      loadCity(city);
    },
    () => {
      setStatus('En direct · Open-Meteo');
      showNotice('Autorisation de géolocalisation refusée ou indisponible. Vous pouvez rechercher votre ville manuellement.');
    },
    { enableHighAccuracy: false, timeout: 8000 }
  );
});

// Boot
renderUnitButtons();
renderQuickCities();
loadCity(state.city);
