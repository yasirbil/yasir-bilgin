/* Shared site search: identical ranking, index, snippets and keyboard behavior. */
(() => {
  if (window.YBSearch) return;
function pathToTitle(url) {
  try {
    const path = new URL(url).pathname;
    const file = path.split('/').pop().replace('.html', '');
    return file
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase())
      .trim() || path;
  } catch {
    return url;
  }
}

function pathToBreadcrumb(url) {
  try {
    const parts = new URL(url).pathname.split('/').filter(Boolean);
    parts.pop();
    return parts.join(' › ') || 'home';
  } catch {
    return '';
  }
}

let indexRequest;
function readIndex() {
  if (!indexRequest) indexRequest = fetch('/assets/search-index.json')
    .then(res => { if (!res.ok) throw Error('Index unavailable'); return res.json(); })
    .then(data => { if (!Array.isArray(data) || !data.length) throw Error('Invalid index'); return data; })
    .catch(() => { indexRequest = null; return null; });
  return indexRequest;
}

function highlight(text, query) {
  const terms = foldSearch(query).split(' ').filter(Boolean);
  const words = new Set(terms);
  for (const group of concepts) {
    if (group.some(t => words.has(t))) group.forEach(t => words.add(t));
  }
  return cleanText(text).split(/([\p{L}\p{M}\p{N}’'ʾʿ]+)/gu).map((part,index) => {
    const safe = escapeText(part);
    return index%2 && words.has(foldSearch(part)) ? '<mark>'+safe+'</mark>' : safe;
  }).join('');
}

function foldSearch(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/ı/g, 'i').replace(/['’‘`ʿʾ]/g, '').replace(/[-\s]+/g, ' ').trim();
}

function cleanText(value) {
  return String(value || '').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
}
function escapeText(value) {
  return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
const concepts = [
  ['quran','kuran','koran'], ['hadis','hadith'], ['sufism','tasavvuf'],
  ['prayer','namaz'], ['wisdom','hikmet'], ['civilization','medeniyet'],
  ['spirituality','maneviyat'], ['psychology','psikoloji']
];
function rankPages(pages, term) {
  const words = [...new Set(term.split(' '))];
  const groups = words.map(word => [word, ...(concepts.find(g => g.includes(word)) || []).filter(w => w !== word)]);
  return pages.map(page => {
    const title = foldSearch(cleanText(page.title));
    const tags = page.tags.map(t => foldSearch(cleanText(t)));
    const summary = foldSearch(cleanText(page.desc));
    let score = title === term ? 10000 : title.includes(term) ? 500 : 0;
    for (const group of groups) {
      let best = 0;
      for (const word of group) {
        const points = title.includes(word) ? 90 : tags.some(t => t.includes(word)) ? 55 :
          word.length >= 3 && summary.includes(word) ? 20 : 0;
        best = Math.max(best, word === group[0] ? points : points / 2);
      }
      if (!best) return null;
      score += best;
    }
    return {page,score};
  }).filter(Boolean).sort((a,b) => b.score-a.score).map(hit => hit.page);
}

let bodies, pendingBodies;
function loadBodies() {
  if (!pendingBodies) pendingBodies = Promise.all([0,1,2,3].map(async n => {
    const response = await fetch('/assets/body-' + n + '.json.gz?v=2');
    if (!response.ok) throw Error('Index unavailable');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const stream = new Blob([bytes]).stream();
    return new Response(bytes[0] === 31 && bytes[1] === 139 ?
      stream.pipeThrough(new DecompressionStream('gzip')) : stream).json();
  })).then(parts => {
    bodies = new Map(Object.entries(Object.assign({}, ...parts)).map(([url, raw]) =>
      [url, {raw, folded:foldSearch(raw)}]));
  }).catch(error => { pendingBodies = null; throw error; });
  return pendingBodies;
}
function bodyMatches(pages, term, existing) {
  const seen = new Set(existing.map(p => p.url));
  const words = term.split(' ').sort((a,b)=>b.length-a.length);
  const exact = [], other = [];
  for (const page of pages) {
    const body = bodies.get(page.url);
    if (!body || seen.has(page.url) || !words.every(w => body.folded.includes(w))) continue;
    const phrase = body.folded.indexOf(term);
    const pos = phrase >= 0 ? phrase : body.folded.indexOf(words[0]);
    // Fold only the prefix up to the match to account for removed punctuation.
    let offset = pos;
    while (offset < body.raw.length) {
      const gap = pos - foldSearch(body.raw.slice(0,offset)).length;
      if (gap < 24) break;
      offset += gap;
    }
    const start=Math.max(0,offset-65);
    const desc=(start?'…':'') + body.raw.slice(start,start+240) + (start+240<body.raw.length?'…':'');
    (phrase >= 0 ? exact : other).push({...page,desc});
  }
  return exact.concat(other);
}

function mount({input: searchInput, button: searchBtn, results: searchResults, fullText, updateUrl = false}) {
let sitemapPages = [], sitemapLoaded = false, searchGeneration = 0;
async function loadSitemap() {
  const generation = searchGeneration;
  if (sitemapLoaded) return;
  searchResults.classList.add('visible');
  searchResults.innerHTML = '<span class="search-status">Loading pages…</span>';
  try {
    // Load title index
    const idx = await readIndex();
    if (idx) {
      const projects = await fetch('/assets/projects-index.json')
        .then(r => r.ok ? r.json() : [])
        .then(data => Array.isArray(data) ? data : [])
        .catch(() => []);
      sitemapPages = idx.concat(projects).map(a => ({
        url:        a.url,
        title:      a.title,
        breadcrumb: [a.section, a.subsec].filter(Boolean).join(' › '),
        desc:       a.desc || '',
        tags:       a.tags || [],
      }));
    } else {
      // Fallback: sitemap
      const res  = await fetch('/sitemap.xml');
      if (!res.ok) throw Error('Sitemap unavailable');
      const text = await res.text();
      const parser = new DOMParser();
      const xml    = parser.parseFromString(text, 'application/xml');
      const locations = Array.from(xml.querySelectorAll('url > loc'));
      if (xml.querySelector('parsererror') || !locations.length) throw Error('Invalid sitemap');
      sitemapPages = locations.map(el => {
        const url = el.textContent.trim();
        return { url, tags: [], title: pathToTitle(url), breadcrumb: pathToBreadcrumb(url) };
      });
    }
    sitemapLoaded = true;
  } catch (e) {
    searchResults.innerHTML = '<span class="search-status">Could not load pages. Check your connection and press Search to retry.</span>';
    return;
  }
  if (generation === searchGeneration) runSearch(searchInput.value.trim());
}

function runSearch(q, failed=false) {
  const generation = ++searchGeneration;
  if(typeof document!=='undefined')document.dispatchEvent(new CustomEvent('yb-search',{detail:null}));
  const full = typeof fullToggle !== 'undefined' && fullToggle.checked;
  const term = foldSearch(q);
  const url = new URL(location.href);
  if (full) url.searchParams.set('full','1');
  else url.searchParams.delete('full');
  if (q) url.searchParams.set('q', q);
  else url.searchParams.delete('q');
  if (updateUrl && /^https?:$/.test(url.protocol) && url.href !== location.href) {
    history.replaceState(history.state, '', url);
  }
  if (!term) {
    ++searchGeneration; searchResults.classList.remove('visible');
    searchResults.innerHTML = '';
    return;
  }

  if (!sitemapLoaded) {
    loadSitemap();
    return;
  }

  const matches = rankPages(sitemapPages, term);
  let notice = '';
  if (full && term.length < 3) notice = ' Enter at least 3 characters to search article text.';
  else if (full && failed) notice = ' Article text unavailable. Press Search to retry.';
  else if (full && !bodies) {
    notice = ' Searching article text…';
    loadBodies().then(() => {
      if (generation === searchGeneration) runSearch(q);
    }, () => {
      if (generation === searchGeneration) runSearch(q,true);
    });
  } else if (full) matches.push(...bodyMatches(sitemapPages,term,matches));
  searchResults.scrollTop = 0;

  searchResults.classList.add('visible');

  if(typeof document!=='undefined' && (!full || term.length<3 || bodies || failed))
    document.dispatchEvent(new CustomEvent('yb-search',{detail:{count:matches.length,full:!!(full && bodies && term.length>=3)}}));
  if (!matches.length) {
    searchResults.innerHTML = `<span class="search-status">${notice || "No results. Try fewer words or a related term."}</span>`;
    return;
  }

  const countMsg = matches.length === 1 ? '1 result found.' : `${matches.length} results found.`;
  searchResults.innerHTML =
    `<span class="search-status">${countMsg}${notice}</span>` +
    matches.map(p => {
      const tagPills = p.tags.length
        ? `<span class="result-tags">${p.tags.map(t => `<span class="result-tag">${highlight(t, q)}</span>`).join('')}</span>`
        : '';
      return `
    <a class="search-result-item" href="${escapeText(p.url)}">
      <span class="result-title">${highlight(p.title, q)}</span>
      <span class="result-path">${highlight(p.breadcrumb, q)}</span>
      ${p.desc ? `<span class="result-summary">${highlight(p.desc, q)}</span>` : ''}
      ${tagPills}
    </a>`;
    }).join('');
}

let debounceTimer;
const fullToggle = fullText;
if (updateUrl) fullToggle.checked = new URLSearchParams(location.search).get('full') === '1';
fullToggle.addEventListener('change',()=>{ clearTimeout(debounceTimer); runSearch(searchInput.value.trim()); });
searchInput.addEventListener('input', function() {
  clearTimeout(debounceTimer);
  ++searchGeneration;
  const q = this.value.trim();
  if (!q) return runSearch('');
  debounceTimer = setTimeout(() => runSearch(q), 180);
});

searchBtn.addEventListener('click', () => runSearch(searchInput.value.trim()));
searchInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter')  runSearch(this.value.trim());
  if (e.key === 'Escape') { clearTimeout(debounceTimer); ++searchGeneration; searchResults.classList.remove('visible'); searchResults.innerHTML = ''; }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    const first = searchResults.querySelector('.search-result-item');
    if (first) first.focus();
  }
});

// Arrow-key navigation within results
searchResults.addEventListener('keydown', function(e) {
  const items = Array.from(this.querySelectorAll('.search-result-item'));
  const idx   = items.indexOf(document.activeElement);
  if (e.key === 'ArrowDown')  { e.preventDefault(); items[Math.min(idx + 1, items.length - 1)]?.focus(); }
  if (e.key === 'ArrowUp')    { e.preventDefault(); idx > 0 ? items[idx - 1].focus() : searchInput.focus(); }
  if (e.key === 'Escape')     { ++searchGeneration; searchResults.classList.remove('visible'); searchResults.innerHTML = ''; searchInput.focus(); }
});

document.addEventListener('click', function(e) {
  if (updateUrl && !e.target.closest('.search-box-container')) {
    clearTimeout(debounceTimer);
    ++searchGeneration; searchResults.classList.remove('visible');
  }
});

if (updateUrl) { searchInput.value = new URLSearchParams(location.search).get('q') || ''; loadSitemap(); }
return {run: () => runSearch(searchInput.value.trim()), cancel: () => {clearTimeout(debounceTimer); ++searchGeneration;} };


}
window.YBSearch = {readIndex, mount};
})();
