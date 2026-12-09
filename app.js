'use strict';

const $ = (s, root = document) => root.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons = {
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z"/><path d="M22 4h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5z"/>',
  search:'<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 4.5 4.5"/>',
  bolt:'<path d="m14 2-10 12h7l-1 8 10-12h-7z"/>',
  check:'<path d="m5 12 4 4 10-10"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cards:'<rect x="7" y="4" width="13" height="17" rx="3"/><path d="m6 18-3-1 2-14 11-1 1 2M11 10h5m-5 4h3"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',
  chart:'<path d="M4 4v16h17M8 16v-4m5 4V7m5 9v-6"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  mean:'<path d="M5 5h14M5 9l5 6-5 6m14-12-5 6 5 6"/>',
  spread:'<path d="M2 19h20M3 17C7 17 7 5 12 5s5 12 9 12M12 4v15"/>',
  sample:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="9" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="16" cy="15" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="12" cy="12" r="2"/>',
  regression:'<path d="M3 3v18h18M6 17 20 5"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="13" r="1"/><circle cx="16" cy="6" r="1"/>',
  time:'<path d="M3 19h18M4 15l5-6 5 3 6-8"/><path d="M16 4h4v4"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m14 5-7 7 7 7"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8"/>',
  bookmark:'<path d="M6 3h12v19l-6-4-6 4z"/>',
  rotate:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
  zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><path d="M10 10h4v4h-4z"/>',
  terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  trophy:'<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 5 4m7-7h4v3a4 4 0 0 1-5 4m-3 1v6m-4 2h8"/>',
};
const icon = (name, cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;
const COURSES = {
  statistics: {title:'Статистические методы анализа данных', short:'Статистика', file:'data.json', storage:'statistica-progress-v1', categories:['Основы','Анализ данных','Связи и модели']},
  os: {title:'Операционные системы и среды', short:'Операционные системы', file:'os-data.json', storage:'ggntu-os-progress-v1', categories:['Основы ОС','Ресурсы и устройства','Windows и Linux']}
};
let courseId = 'statistics', currentPath = '', routeVersion = 0;
const courseCache = new Map();
const course = () => COURSES[courseId];
function courseHref(path='') {
  path=path.replace(/^#/, '');
  if(path==='main'||path.startsWith('section-'))return '#'+path;
  return '#'+(courseId==='os'?'os'+(path?'/':''):'')+path;
}
const sourceLabel = l => courseId==='os' ? `Лекция ${l.number} · ${l.slideCount} слайдов` : `${l.pages.length} ${plural(l.pages.length,['страница','страницы','страниц'])} конспекта`;
let data, lectures = [], bank = [], store, quiz = null, flash = null, quizTimer = null;
let sourcePage = 1, sourceRotation = 0, sourceZoom = false;
function readStore() {
  try { const s = JSON.parse(localStorage.getItem(course().storage)); return {read:[],saved:[],attempts:[],known:[],...s}; }
  catch { return {read:[],saved:[],attempts:[],known:[]}; }
}
function persist() {
  try { localStorage.setItem(course().storage,JSON.stringify(store)); }
  catch { toast('Браузер не разрешает сохранить прогресс.'); }
  const badge=$('.progress-dot'), link=$('.nav-progress');
  if(badge)badge.textContent=`${store.read.length}/${lectures.length}`;
  if(link)link.setAttribute('aria-label',`Мой прогресс: ${store.read.length} из ${lectures.length} тем изучено`);
}
function toast(s) { $('#toast').textContent=s; $('#toast').classList.add('visible'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>$('#toast').classList.remove('visible'),2700); }
const plural = (n, forms) => forms[n%10===1 && n%100!==11 ? 0 : n%10>=2 && n%10<=4 && (n%100<12 || n%100>14) ? 1 : 2];
const qLabel = n => `${n} ${plural(n,['вопрос','вопроса','вопросов'])}`;
const minutes = n => `${n} мин`;
const shuffle = list => { const result=[...list]; for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];} return result; };
const button = (text, href, kind='primary', sym='') => `<a class="button ${kind}" href="${courseHref(href)}">${sym?icon(sym):''}${text}</a>`;
const findLecture = id => lectures.find(l=>l.id===id);
const best = id => Math.max(0,...store.attempts.filter(a=>a.topic===id).map(a=>Math.round(a.score/a.total*100)));

function header(home=false) {
  $('#header').className=`header ${home?'on-purple':''}`;
  $('#header').innerHTML=`<div class="nav-wrap"><div class="nav-identity"><a class="brand" href="${courseHref(``)}" aria-label="ГГНТУ — Экзамены, главная"><span class="brand-symbol"><img src="ggntu-emblem.svg" alt="" aria-hidden="true"></span>ГГНТУ<span class="brand-dot"> · </span>Экзамены</a><label class="course-picker"><span class="sr-only">Выбрать предмет</span><select id="course-picker" aria-label="Выбрать предмет">${Object.entries(COURSES).map(([id,c])=>`<option value="${id}" ${id===courseId?'selected':''}>${esc(c.title)}</option>`).join('')}</select></label></div><nav class="desktop-nav" aria-label="Основная навигация"><a href="${courseHref(`lectures`)}" class="${currentPath.startsWith('lecture')?'active':''}">Материалы</a><a href="${courseHref(`quiz`)}" class="${currentPath.startsWith('quiz')?'active':''}">Квизы</a><a href="${courseHref(`flashcards`)}" class="${currentPath.startsWith('flashcards')?'active':''}">Карточки</a><a href="${courseHref(`sources`)}">${courseId==='os'?'Курс и практика':'Конспект'}</a></nav><a class="nav-progress" href="${courseHref(`progress`)}" aria-label="Мой прогресс: ${store.read.length} из ${lectures.length} тем изучено">${icon('chart')}<span>Мой прогресс</span><span class="progress-dot">${store.read.length}/${lectures.length}</span></a><button class="mobile-menu icon-button" aria-label="Открыть меню" aria-expanded="false">${icon('menu')}</button></div><nav class="mobile-nav" aria-label="Мобильная навигация" hidden><a href="${courseHref(`lectures`)}">Материалы</a><a href="${courseHref(`quiz`)}">Квизы</a><a href="${courseHref(`flashcards`)}">Карточки</a><a href="${courseHref(`sources`)}">${courseId==='os'?'Курс и практика':'Конспект'}</a><a href="${courseHref(`progress`)}">Мой прогресс</a></nav>`;
  $('#course-picker').onchange=e=>{location.hash=e.target.value==='os'?'os':'';};
  $('.mobile-menu').onclick=e=>{const open=e.currentTarget.getAttribute('aria-expanded')==='true';e.currentTarget.setAttribute('aria-expanded',!open);$('.mobile-nav').hidden=open;};
  $('#footer').innerHTML=`<div class="footer-wrap"><a class="brand" href="${courseHref(``)}"><span class="brand-symbol"><img src="ggntu-emblem.svg" alt="" aria-hidden="true"></span>ГГНТУ<span class="brand-dot"> · </span>Экзамены</a><p>${esc(course().title)}.<br>Твой конспект. Твой темп. Твой результат.</p><div><a href="${courseHref(`sources`)}">${courseId==='os'?'Лекции и задания':'23 страницы конспекта'}</a><a href="${courseHref(`progress`)}">Прогресс на этом устройстве</a></div><span class="footer-note">Сделано для подготовки к экзамену</span></div>`;
}

function illustration(l,index) {
  const type = l.icon || 'chart';
  if(courseId==='os')return osIllustration(l);
  let graphic;
  if(type==='spread' || type==='mean') graphic='<path d="M25 92h230" class="chart-axis"/><path d="M27 89C75 89 83 24 137 24s60 65 116 65" class="curve"/><path d="M137 28v64" class="chart-dash"/><text x="129" y="118">x̄</text><circle cx="137" cy="24" r="6" class="chart-dot"/>';
  else if(type==='regression') graphic='<path d="M30 14v80h225" class="chart-axis"/><path d="m44 83 190-59" class="curve"/><g class="chart-dots"><circle cx="61" cy="73" r="5"/><circle cx="92" cy="76" r="5"/><circle cx="112" cy="58" r="5"/><circle cx="152" cy="59" r="5"/><circle cx="178" cy="37" r="5"/><circle cx="222" cy="30" r="5"/></g><text x="155" y="113">y = a + bx</text>';
  else if(type==='time') graphic='<path d="M25 96h230" class="chart-axis"/><path d="m35 77 44-22 42 13 40-37 40 14 42-29" class="curve"/><g class="chart-dots"><circle cx="35" cy="77" r="5"/><circle cx="79" cy="55" r="5"/><circle cx="121" cy="68" r="5"/><circle cx="161" cy="31" r="5"/><circle cx="201" cy="45" r="5"/><circle cx="243" cy="16" r="5"/></g>';
  else if(type==='sample') graphic='<g class="chart-dots"><circle cx="65" cy="35" r="6"/><circle cx="102" cy="25" r="6"/><circle cx="135" cy="43" r="6"/><circle cx="176" cy="29" r="6"/><circle cx="218" cy="43" r="6"/><circle cx="49" cy="79" r="6"/><circle cx="94" cy="75" r="6"/><circle cx="140" cy="85" r="6"/><circle cx="181" cy="72" r="6"/><circle cx="228" cy="87" r="6"/></g><ellipse cx="116" cy="67" rx="50" ry="42" class="chart-ring"/><text x="185" y="114">n ⊂ N</text>';
  else graphic='<path d="M26 96h230" class="chart-axis"/><rect x="45" y="56" width="30" height="39" rx="6"/><rect x="91" y="32" width="30" height="63" rx="6"/><rect x="137" y="17" width="30" height="78" rx="6"/><rect x="183" y="45" width="30" height="50" rx="6"/><path d="M40 43c56-24 110-38 178-12" class="chart-dash"/>';
  return `<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">${graphic}</svg><span class="illustration-symbol">${icon(type)}</span>`;
}
function lectureCard(l,i=0) {
  const read=store.read.includes(l.id);
  return `<article class="lesson-card"><a class="lesson-art ${esc(l.color || 'purple')}" href="${courseHref(`lecture/${l.id}`)}" tabindex="-1" aria-hidden="true">${illustration(l,i)}<span class="art-label">${esc(l.category)}</span>${read?`<span class="read-chip">${icon('check')}Изучено</span>`:''}</a><div class="lesson-card-body"><div class="lesson-meta"><span>${icon('book')}${sourceLabel(l)}</span><button class="save-button icon-button ${store.saved.includes(l.id)?'is-saved':''}" data-save="${l.id}" aria-label="${store.saved.includes(l.id)?'Убрать из сохранённого':'Сохранить лекцию'}: ${esc(l.title)}" aria-pressed="${store.saved.includes(l.id)}">${icon('bookmark')}</button></div><h3><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a></h3><p>${esc(l.description)}</p><div class="card-bottom"><span>${icon('clock')}${minutes(l.minutes)}</span><a href="${courseHref(`quiz/${l.id}`)}" class="quiz-link">${icon('bolt')}Быстрый квиз</a></div></div></article>`;
}
function home() {
  const next=lectures.find(l=>!store.read.includes(l.id)) || lectures[0];
  $('#main').innerHTML=`<section class="hero"><div class="hero-glow"></div><div class="hero-content"><span class="hero-pill">${icon('check')}По твоим лекциям. Без регистрации.</span><h1>${courseId==='os'?'Разберись в ОС.':'Пойми статистику.'}<br><span>Сдай с уверенностью.</span></h1><p class="hero-description">${courseId==='os'?'Процессы, память, Windows и Linux:':'Всё для экзамена по статистическим методам анализа данных:'}<br class="desktop-break"> ${courseId==='os'?'понятные лекции, команды и практика в одном месте.':'понятные объяснения, формулы и практика в одном месте.'}</p><div class="hero-actions">${button('Начать подготовку',`#lecture/${next.id}`,'light','book')}${button('Проверить себя','#quiz','ghost','bolt')}</div><div class="hero-benefits"><span>${icon('check')}Лекции простым языком</span><span>${icon('check')}Тесты с объяснениями</span><span>${icon('check')}В своём темпе</span></div></div><span class="hero-scribble scribble-left">${courseId==='os'?'>_':'x̄'}</span><span class="hero-scribble scribble-right">${courseId==='os'?'{ }':'σ²'}</span></section><div class="container"><section class="materials-section"><div class="section-heading"><div><span class="eyebrow">Твоя база знаний</span><h2>${courseId==='os'?'От устройства ядра<br>до командной строки':'От первого понятия<br>до последней формулы'}</h2><p>Выбирай тему, разбирайся в теории и сразу закрепляй.</p></div><a class="text-link" href="${courseHref(`lectures`)}">Все материалы ${icon('chevron')}</a></div><div class="filter-row" role="group" aria-label="Разделы лекций">${['Все темы',...course().categories].map((c,i)=>`<button class="filter-chip ${i===0?'selected':''}" data-home-filter="${c}">${c}</button>`).join('')}</div><div id="home-grid" class="lesson-grid">${lectures.slice(0,6).map(lectureCard).join('')}</div></section><section class="practice-banner"><div><span class="banner-pill">${icon('bolt')}5 вопросов · около 3 минут</span><h2>Прочитал? Теперь<br>проверь, что запомнил.</h2><p>Короткий квиз покажет, что уже получается,<br>а к чему стоит вернуться.</p>${button('Пройти быстрый квиз','#quiz/all','light','bolt')}</div><div class="quiz-preview" aria-hidden="true"><div class="preview-top"><span>Проверим интуицию?</span><span>01 / 05</span></div><h3>${courseId==='os'?'Что происходит<br>при вытеснении<br>процесса?':'Что показывает<br>среднее квадратическое<br>отклонение?'}</h3><div class="preview-option">${courseId==='os'?'Процесс завершается':'Среднее значение признака'}</div><div class="preview-option correct">${icon('check')}${courseId==='os'?'Процесс уступает процессор':'Разброс значений вокруг среднего'}</div><div class="preview-explanation">${courseId==='os'?'Контекст сохраняется для продолжения работы.':'Верно! Чем больше σ, тем сильнее разброс.'}</div><div class="preview-dots"><i></i><i></i><i></i><i></i><i></i></div></div></section><section class="how-section"><h2>Подготовка, которая<br>складывается в результат</h2><div class="how-grid"><article><span class="how-icon mint">${icon('book')}</span><h3>Разберись в теме</h3><p>${courseId==='os'?'Устройство ОС, команды и примеры по материалам лекций.':'Объяснения, примеры и формулы. Оригинальный конспект всегда рядом.'}</p></article><article><span class="how-icon purple">${icon('cards')}</span><h3>Запомни главное</h3><p>Повторяй определения по карточкам и отмечай то, что уже знаешь.</p></article><article><span class="how-icon peach">${icon('bolt')}</span><h3>Закрепи практикой</h3><p>Проходи короткие квизы или пробный экзамен с разбором ответов.</p></article></div></section></div>`;
  document.querySelectorAll('[data-home-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-home-filter]').forEach(x=>x.classList.toggle('selected',x===b));$('#home-grid').innerHTML=lectures.filter(l=>b.dataset.homeFilter==='Все темы'||l.category===b.dataset.homeFilter).slice(0,6).map(lectureCard).join('');});
}
function catalog(query='') {
  $('#main').innerHTML=`<div class="container page"><div class="page-heading"><span class="eyebrow">${esc(course().title)}</span><h1>Материалы к экзамену</h1><p>${courseId==='os'?'Лекции от основ ОС до сценариев Bash: теория, команды и примеры.':'Все темы из конспекта: теория, примеры и формулы для повторения.'}</p></div><div class="catalog-toolbar"><div class="search-field">${icon('search')}<input id="catalog-search" type="search" value="${esc(query)}" placeholder="Поиск по темам и определениям" aria-label="Поиск по лекциям"></div><label class="saved-filter"><input type="checkbox" id="saved-only">${icon('bookmark')}Сохранённые</label></div><div class="filter-row" role="group" aria-label="Разделы"><button class="filter-chip selected" data-filter="all">Все темы</button>${course().categories.map(c=>`<button class="filter-chip" data-filter="${c}">${c}</button>`).join('')}</div><p id="search-count" class="result-count" aria-live="polite"></p><div id="catalog-grid" class="lesson-grid"></div></div>`;
  let category='all';
  const update=()=>{const q=$('#catalog-search').value.toLocaleLowerCase('ru').trim();const saved=$('#saved-only').checked;const list=lectures.filter(l=>(category==='all'||l.category===category)&&(!saved||store.saved.includes(l.id))&&(!q||JSON.stringify(l).toLocaleLowerCase('ru').includes(q)));$('#search-count').textContent=`${list.length} ${plural(list.length,['тема','темы','тем'])}`;$('#catalog-grid').innerHTML=list.length?list.map(lectureCard).join(''):`<div class="empty-state">${icon('search')}<h2>Ничего не нашлось</h2><p>Попробуй другое слово или выбери все темы.</p><button class="button primary" id="clear-search">Сбросить фильтры</button></div>`;if($('#clear-search'))$('#clear-search').onclick=()=>{$('#catalog-search').value='';$('#saved-only').checked=false;category='all';document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('selected',b.dataset.filter==='all'));update();};};
  $('#catalog-search').oninput=update;$('#saved-only').onchange=update;
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{category=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('selected',x===b));update();});update();
}
function lectureView(id) {
  const l=findLecture(id);if(!l)return notFound();
  const i=lectures.indexOf(l),read=store.read.includes(id);
  $('#main').innerHTML=`<div class="container page"><div class="breadcrumbs"><a href="${courseHref(`lectures`)}">Все материалы</a>${icon('chevron')}<span>${esc(l.category)}</span></div><div class="reading-layout"><aside class="reading-sidebar"><span class="eyebrow">В этой лекции</span><nav aria-label="Содержание лекции">${l.sections.map((s,i)=>`<a href="${courseHref(`section-${i}`)}" data-section="${i}" class="${i===0?'current':''}">${esc(s.heading)}</a>`).join('')}</nav><div class="sidebar-quiz">${icon('bolt')}<h3>Закрепим?</h3><p>${qLabel(Math.min(5,l.questions.length))} по этой теме</p>${button('Начать квиз',`#quiz/${l.id}`,'primary')}</div></aside><article class="lecture-article"><div class="lecture-category ${l.color}">${icon(l.icon)}${esc(l.category)}</div><h1>${esc(l.title)}</h1><p class="lecture-lead">${esc(l.description)}</p><div class="reading-meta"><span>${icon('clock')}${minutes(l.minutes)} на чтение</span><span>${icon('image')}${sourceLabel(l)}</span><button class="inline-save ${store.saved.includes(id)?'is-saved':''}" data-save="${id}" aria-pressed="${store.saved.includes(id)}">${icon('bookmark')}Сохранить</button></div><div class="article-divider"></div>${l.sections.map((s,i)=>`<section class="article-section" id="section-${i}"><h2>${esc(s.heading)}</h2>${(s.paragraphs||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${s.formula?`<div class="formula-box"><span>Формула</span><div>${esc(s.formula)}</div></div>`:''}${s.code?`<pre class="code-block"><code>${esc(s.code)}</code></pre>`:''}${s.example?`<div class="example-box"><span>${icon('chart')}Разберём на примере</span><p>${esc(s.example)}</p></div>`:''}</section>`).join('')}${l.terms?.length?`<section class="article-section"><h2>Запомни главное</h2><dl class="terms-list">${l.terms.map(t=>`<div><dt>${esc(t.term)}</dt><dd>${esc(t.definition)}</dd></div>`).join('')}</dl><a class="text-link" href="${courseHref(`flashcards/${id}`)}">${icon('cards')}Повторить на карточках</a></section>`:''}${l.notes?.length?`<div class="source-note"><h3>Уточнения к конспекту</h3>${l.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</div>`:''}${courseId==='os'?`<section class="article-section source-section"><h2>Материал лекции</h2><p>${esc(l.original)} · ${l.slideCount} слайдов. Здесь основные темы изложены для повторения перед экзаменом.</p><div class="course-resource-links">${button('Все материалы курса','#sources','secondary','book')}${l.id==='os-processes'?button('Тренажёр планирования','#scheduling','primary','cpu'):''}${button('Вопросы аттестации','#practice','secondary','cards')}</div></section>`:`<section class="article-section source-section"><h2>Оригинальный конспект</h2><p>Сверь объяснение с записью преподавателя. Фотографии можно увеличить и повернуть.</p><div class="source-thumbnails">${l.pages.map(p=>`<button data-source="${p}" class="source-thumb"><img src="page-${String(p).padStart(2,'0')}.jpg" loading="lazy" alt="Страница ${p} рукописного конспекта"><span>Страница ${p}${icon('zoom')}</span></button>`).join('')}</div></section>`}<div class="lecture-complete"><div>${icon('check')}<h3>Ещё одна тема стала понятнее</h3><p>Отметь лекцию и проверь себя на практике.</p></div><button class="button ${read?'secondary':'primary'}" id="mark-read">${icon('check')}${read?'Тема изучена':'Отметить изученной'}</button>${button('Пройти квиз',`#quiz/${id}`,'secondary','bolt')}</div><div class="lecture-pagination">${i>0?`<a href="${courseHref(`lecture/${lectures[i-1].id}`)}">${icon('back')}<span>Предыдущая тема<strong>${esc(lectures[i-1].title)}</strong></span></a>`:'<span></span>'}${i<lectures.length-1?`<a href="${courseHref(`lecture/${lectures[i+1].id}`)}"><span>Следующая тема<strong>${esc(lectures[i+1].title)}</strong></span>${icon('chevron')}</a>`:''}</div></article></div></div>`;
  document.querySelectorAll('[data-section]').forEach(a=>a.onclick=e=>{e.preventDefault();$(`#section-${a.dataset.section}`).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});document.querySelectorAll('[data-section]').forEach(x=>x.classList.toggle('current',x===a));});
  $('#mark-read').onclick=()=>{store.read=store.read.includes(id)?store.read.filter(x=>x!==id):[...store.read,id];persist();const b=$('#mark-read');b.innerHTML=icon('check')+(store.read.includes(id)?'Тема изучена':'Отметить изученной');b.className=`button ${store.read.includes(id)?'secondary':'primary'}`;toast(store.read.includes(id)?'Тема отмечена. Отличный шаг к экзамену!':'Отметка снята');};
}
function quizHub() {
  $('#main').innerHTML=`<div class="container page"><div class="page-heading"><span class="eyebrow">Маленькая практика — большой результат</span><h1>Проверь, что запомнил</h1><p>Выбери быстрый квиз по теме или устрой себе репетицию экзамена.</p></div><div class="quiz-modes"><article class="mode-card purple"><span class="mode-icon">${icon('bolt')}</span><div><span>Быстрое повторение</span><h2>Пять вопросов.<br>Три минуты для себя.</h2><p>Случайные вопросы по всему курсу.<br>Разбор сразу после каждого ответа.</p>${button('Начать быстрый квиз','#quiz/all','primary','bolt')}</div><span class="mode-watermark">5</span></article><article class="mode-card dark"><span class="mode-icon">${icon('trophy')}</span><div><span>Пробный экзамен</span><h2>Готов к экзамену?<br>Давай проверим.</h2><p>20 вопросов, 15 минут.<br>Все ответы и объяснения — в конце.</p>${button('Пройти пробный экзамен','#exam','lime','trophy')}</div></article></div><div class="section-heading compact"><div><h2>Или закрепи конкретную тему</h2><p>В каждом квизе до 5 вопросов из выбранной лекции.</p></div></div><div class="topic-quiz-grid">${lectures.map(l=>`<a class="topic-quiz" href="${courseHref(`quiz/${l.id}`)}"><span class="topic-icon ${l.color}">${icon(l.icon)}</span><div><h3>${esc(l.title)}</h3><span>${qLabel(Math.min(5,l.questions.length))} · ${best(l.id)?`лучший результат ${best(l.id)}%`:'ещё не пройден'}</span></div>${icon('chevron')}</a>`).join('')}</div></div>`;
}
function startQuiz(topic='all',exam=false) {
  if(topic!=='all'&&!findLecture(topic))return notFound();
  clearInterval(quizTimer);
  const pool=topic==='all'?bank:bank.filter(q=>q.lecture===topic);
  quiz={topic,exam,questions:shuffle(pool).slice(0,exam?20:5),index:0,answers:[],selected:null,revealed:false,deadline:Date.now()+15*60*1000,started:Date.now()};
  renderQuestion();
  if(exam)quizTimer=setInterval(()=>{if(!quiz || !quiz.exam)return;const remaining=Math.max(0,Math.ceil((quiz.deadline-Date.now())/1000));if($('#exam-timer'))$('#exam-timer').textContent=`${Math.floor(remaining/60)}:${String(remaining%60).padStart(2,'0')}`;if(remaining===0)finishQuiz(true);},1000);
}
function renderQuestion() {
  const q=quiz.questions[quiz.index];const total=quiz.questions.length;
  const feedback=quiz.revealed&&!quiz.exam;
  $('#main').innerHTML=`<div class="quiz-page"><div class="quiz-top"><a href="${courseHref(`quiz`)}" class="quiz-close" aria-label="Выйти из квиза">${icon('close')}</a><span>${quiz.exam?'Пробный экзамен':quiz.topic==='all'?'Быстрый квиз по всему курсу':esc(findLecture(quiz.topic).title)}</span>${quiz.exam?`<span class="timer">${icon('clock')}<b id="exam-timer">${Math.floor(Math.max(0,quiz.deadline-Date.now())/60000)}:${String(Math.floor(Math.max(0,quiz.deadline-Date.now())/1000)%60).padStart(2,'0')}</b></span>`:`<span>${quiz.index+1} / ${total}</span>`}</div><div class="quiz-progress"><span style="width:${quiz.index/total*100}%"></span></div><div class="question-card"><span class="question-kicker">${quiz.exam?`Вопрос ${quiz.index+1} из ${total}`:esc(findLecture(q.lecture).category)}</span><h1>${esc(q.prompt)}</h1><div class="answer-options" role="group" aria-label="Варианты ответа">${q.options.map((o,i)=>`<button class="answer-option ${quiz.selected===i?'chosen':''} ${feedback&&i===q.correct?'correct':''} ${feedback&&quiz.selected===i&&i!==q.correct?'incorrect':''}" data-answer="${i}" ${feedback?'disabled':''}><span class="answer-letter">${feedback&&i===q.correct?icon('check'):['А','Б','В','Г'][i]}</span><span>${esc(o)}</span>${quiz.selected===i&&!feedback?'<span class="selection-dot"></span>':''}</button>`).join('')}</div>${feedback?`<div class="answer-feedback ${quiz.selected===q.correct?'success':'try-again'}" role="status"><strong>${icon(quiz.selected===q.correct?'check':'book')}${quiz.selected===q.correct?'Всё верно!':'Разберёмся вместе'}</strong><p>${esc(q.explanation)}</p><a href="${courseHref(`lecture/${q.lecture}`)}">Вернуться к материалу</a></div>`:''}<div class="question-bottom"><span>${quiz.exam?'Выбери один ответ. Разбор будет в конце.':feedback?'Ещё немного — и тема закрепится.':'Ошибаться здесь — часть подготовки.'}</span><button class="button primary" id="quiz-next" ${quiz.selected===null?'disabled':''}>${feedback||quiz.exam?(quiz.index===total-1?'Посмотреть результат':'Следующий вопрос'):'Проверить ответ'}</button></div></div><p class="quiz-footnote">${icon('book')}Все вопросы составлены по материалам твоего конспекта</p></div>`;
  document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{quiz.selected=Number(b.dataset.answer);renderQuestion();});
  $('#quiz-next').onclick=()=>{if(quiz.selected===null)return;if(!quiz.exam&&!quiz.revealed){quiz.revealed=true;quiz.answers[quiz.index]=quiz.selected;renderQuestion();return;}quiz.answers[quiz.index]=quiz.selected;if(quiz.index+1>=total)finishQuiz();else{quiz.index++;quiz.selected=null;quiz.revealed=false;renderQuestion();window.scrollTo(0,0);}};
}
function finishQuiz(timedOut=false) {
  clearInterval(quizTimer);if(!quiz)return;
  const done=quiz;quiz=null;
  const score=done.questions.filter((q,i)=>q.correct===done.answers[i]).length, percent=Math.round(score/done.questions.length*100);
  store.attempts.push({topic:done.topic,exam:done.exam,score,total:done.questions.length,date:new Date().toISOString(),duration:Math.round((Date.now()-done.started)/1000)});store.attempts=store.attempts.slice(-100);persist();
  $('#main').innerHTML=`<div class="container result-page"><div class="result-hero"><div class="result-icon">${icon(percent>=80?'trophy':'chart')}</div><span class="eyebrow">${timedOut?'Время вышло':done.exam?'Пробный экзамен завершён':'Квиз пройден'}</span><h1>${percent>=80?'Хорошо получается!':percent>=50?'Знания складываются.':'Теперь понятно, что повторить.'}</h1><p>${percent>=80?'Ты уверенно разбираешься в теме. Продолжай в том же духе.':'Разбери ответы ниже и вернись к темам, которые пока вызывают вопросы.'}</p><div class="result-score"><strong>${score}<span> / ${done.questions.length}</span></strong><span>${percent}% правильных ответов</span></div><div class="result-actions">${button('Попробовать ещё раз',done.exam?'#exam':`#quiz/${done.topic}`,'primary','rotate')}${button('К материалам','#lectures','secondary','book')}</div></div><div class="section-heading compact"><h2>Разбор ответов</h2></div><div class="answer-review">${done.questions.map((q,i)=>`<article class="review-item"><span class="review-mark ${q.correct===done.answers[i]?'success':'wrong'}">${icon(q.correct===done.answers[i]?'check':'close')}</span><div><span class="eyebrow">Вопрос ${i+1}</span><h3>${esc(q.prompt)}</h3><p>Твой ответ: <strong>${done.answers[i]===undefined?'Нет ответа':esc(q.options[done.answers[i]])}</strong></p>${q.correct!==done.answers[i]?`<p class="correct-text">Правильный ответ: ${esc(q.options[q.correct])}</p>`:''}<p>${esc(q.explanation)}</p><a class="text-link" href="${courseHref(`lecture/${q.lecture}`)}">${esc(findLecture(q.lecture).title)} ${icon('chevron')}</a></div></article>`).join('')}</div></div>`;
  const retry=$('.result-actions a');retry.onclick=e=>{e.preventDefault();startQuiz(done.topic,done.exam);window.scrollTo(0,0);};
  window.scrollTo(0,0);
}
function flashcards(topic='all') {
  if(topic!=='all'&&!findLecture(topic))return notFound();
  const cards=lectures.filter(l=>topic==='all'||l.id===topic).flatMap(l=>l.terms.map((t,i)=>({...t,id:`${l.id}:${i}`,lecture:l.id})));
  flash={cards,index:0,flipped:false};
  $('#main').innerHTML=`<div class="container page flash-page"><div class="page-heading"><span class="eyebrow">Вспомни, прежде чем подсмотреть</span><h1>Главное — на карточках</h1><p>Прочитай термин, вспомни определение и переверни карточку.</p></div><label class="select-label">Тема<select id="flash-topic"><option value="all">Все темы</option>${lectures.map(l=>`<option value="${l.id}" ${topic===l.id?'selected':''}>${esc(l.title)}</option>`).join('')}</select></label><div id="flash-content"></div></div>`;
  $('#flash-topic').onchange=e=>location.hash=courseHref(`flashcards/${e.target.value}`);renderFlash();
}
function renderFlash() {
  if(!flash.cards.length){$('#flash-content').innerHTML='<p>В этой теме пока нет карточек.</p>';return;}
  if(flash.index>=flash.cards.length){$('#flash-content').innerHTML=`<div class="flash-done">${icon('trophy')}<h2>Все карточки просмотрены</h2><p>Отмечено знакомых: ${flash.cards.filter(c=>store.known.includes(c.id)).length} из ${flash.cards.length}.</p><button class="button primary" id="flash-restart">Повторить ещё раз</button></div>`;$('#flash-restart').onclick=()=>{flash.index=0;flash.flipped=false;renderFlash();};return;}
  const c=flash.cards[flash.index];
  $('#flash-content').innerHTML=`<div class="flash-meta"><span>${esc(findLecture(c.lecture).title)}</span><strong>${flash.index+1} / ${flash.cards.length}</strong></div><div class="quiz-progress"><span style="width:${flash.index/flash.cards.length*100}%"></span></div><button class="flash-card ${flash.flipped?'flipped':''}" id="flip-card" aria-label="${flash.flipped?'Показать термин':'Показать определение'}"><span class="flash-card-label">${flash.flipped?'Определение':'Что означает этот термин?'}</span><strong>${esc(flash.flipped?c.definition:c.term)}</strong><span class="flash-hint">${icon('rotate')}${flash.flipped?'Нажми, чтобы вернуться к термину':'Нажми, чтобы увидеть ответ'}</span></button><div class="flash-actions">${flash.flipped?`<button class="button secondary" id="flash-again">Ещё повторю</button><button class="button primary" id="flash-known">${icon('check')}Это я знаю</button>`:`<button class="button primary" id="flash-reveal">Показать определение</button>`}</div><p class="muted centered">${icon('cards')}Знакомых карточек: ${flash.cards.filter(c=>store.known.includes(c.id)).length} из ${flash.cards.length}</p>`;
  $('#flip-card').onclick=()=>{flash.flipped=!flash.flipped;renderFlash();};
  if($('#flash-reveal'))$('#flash-reveal').onclick=()=>{flash.flipped=true;renderFlash();};
  if($('#flash-known'))$('#flash-known').onclick=()=>{if(!store.known.includes(c.id))store.known.push(c.id);persist();flash.index++;flash.flipped=false;renderFlash();};
  if($('#flash-again'))$('#flash-again').onclick=()=>{store.known=store.known.filter(x=>x!==c.id);persist();flash.index++;flash.flipped=false;renderFlash();};
}
function sources() {
  if(courseId==='os')return osSources();
  $('#main').innerHTML=`<div class="container page"><div class="page-heading"><span class="eyebrow">Из тетради — в понятную систему</span><h1>Твой оригинальный конспект</h1><p>Все 23 фотографии, на которых основаны материалы и вопросы.<br>Открой страницу, увеличь запись или перейди к объяснению.</p></div><div class="notice">${icon('book')}<p>Фото сгруппированы по темам в лекциях. Нумерация здесь соответствует порядку имён исходных файлов, а не порядку занятий.</p></div><div class="source-grid">${data.sources.map(s=>{const related=lectures.filter(l=>l.pages.includes(s.page));return `<article class="source-card"><button class="source-photo" data-source="${s.page}"><img src="${s.file}" alt="Страница ${s.page} рукописных лекций" loading="lazy"><span>${icon('zoom')}Открыть фото</span></button><div><h2>Страница ${s.page}</h2>${related.map(l=>`<a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}${icon('chevron')}</a>`).join('')}</div></article>`;}).join('')}</div></div>`;
}
function openSource(page) {sourcePage=Number(page);sourceRotation=0;sourceZoom=false;renderSource();$('#source-dialog').showModal();}
function renderSource() {
  const source=data.sources.find(s=>s.page===sourcePage);
  $('#source-dialog').innerHTML=`<div class="source-dialog-header"><div><h2 id="source-title">Страница ${sourcePage} из 23</h2><p>${esc(source.original)}</p></div><div class="source-tools"><button class="icon-button" id="source-rotate" aria-label="Повернуть фото">${icon('rotate')}</button><button class="icon-button" id="source-zoom" aria-label="${sourceZoom?'Уменьшить фото':'Увеличить фото'}" aria-pressed="${sourceZoom}">${icon('zoom')}</button><button class="icon-button" id="source-close" aria-label="Закрыть фото">${icon('close')}</button></div></div><div class="source-image-stage ${sourceZoom?'zoomed':''}"><img src="${source.file}" alt="Оригинальная страница ${sourcePage} конспекта" style="transform:rotate(${sourceRotation}deg)"></div><div class="source-dialog-bottom"><button class="button secondary" id="source-prev" ${sourcePage===1?'disabled':''}>${icon('back')}Предыдущая</button><a href="${source.file}" download="Конспект-${sourcePage}.jpg" class="text-link">Скачать фото</a><button class="button secondary" id="source-next" ${sourcePage===23?'disabled':''}>Следующая${icon('chevron')}</button></div>`;
  $('#source-close').onclick=()=>$('#source-dialog').close();$('#source-rotate').onclick=()=>{sourceRotation=(sourceRotation+90)%360;renderSource();};$('#source-zoom').onclick=()=>{sourceZoom=!sourceZoom;renderSource();};$('#source-prev').onclick=()=>{sourcePage--;sourceRotation=0;sourceZoom=false;renderSource();};$('#source-next').onclick=()=>{sourcePage++;sourceRotation=0;sourceZoom=false;renderSource();};
}
function progress() {
  const totalTerms=lectures.reduce((n,l)=>n+l.terms.length,0),average=store.attempts.length?Math.round(store.attempts.reduce((n,a)=>n+a.score/a.total*100,0)/store.attempts.length):0;
  $('#main').innerHTML=`<div class="container page"><div class="page-heading"><span class="eyebrow">Каждый шаг считается</span><h1>Твоя подготовка в цифрах</h1><p>Прогресс сохраняется в этом браузере на этом устройстве.</p></div><div class="progress-stats"><article><span>${icon('book')}Изучено тем</span><strong>${store.read.length}<small> / ${lectures.length}</small></strong><div class="quiz-progress"><span style="width:${store.read.length/lectures.length*100}%"></span></div></article><article><span>${icon('bolt')}Пройдено тестов</span><strong>${store.attempts.length}</strong><p>Средний результат: ${average}%</p></article><article><span>${icon('cards')}Знакомых карточек</span><strong>${store.known.length}<small> / ${totalTerms}</small></strong><p>Повторение превращается в знание</p></article></div><div class="section-heading compact"><h2>Темы курса</h2>${button('Продолжить подготовку',`#lecture/${(lectures.find(l=>!store.read.includes(l.id))||lectures[0]).id}`,'primary','book')}</div><div class="progress-topics">${lectures.map(l=>`<div><span class="progress-check ${store.read.includes(l.id)?'done':''}">${store.read.includes(l.id)?icon('check'):icon(l.icon)}</span><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a><span>${store.read.includes(l.id)?'Изучено':'Можно начать'}</span><a class="text-link" href="${courseHref(`quiz/${l.id}`)}">${best(l.id)?`${best(l.id)}% в квизе`:'Пройти квиз'}</a></div>`).join('')}</div><div class="section-heading compact"><h2>Последние результаты</h2></div>${store.attempts.length?`<div class="attempts">${[...store.attempts].reverse().slice(0,10).map(a=>`<div><span class="topic-icon ${a.exam?'mint':'purple'}">${icon(a.exam?'trophy':'bolt')}</span><div><strong>${a.exam?'Пробный экзамен':a.topic==='all'?'Квиз по всему курсу':esc(findLecture(a.topic)?.title||a.topic)}</strong><span>${new Date(a.date).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}</span></div><b>${a.score} / ${a.total}</b><span>${Math.round(a.score/a.total*100)}%</span></div>`).join('')}</div>`:`<div class="empty-state"><h3>Первый квиз ещё впереди</h3><p>Начни с пяти вопросов — это займёт всего несколько минут.</p>${button('Попробовать квиз','#quiz/all','primary','bolt')}</div>`}</div>`;
}
function notFound() {$('#main').innerHTML=`<div class="container empty-state page"><h1>Кажется, эта тема потерялась</h1><p>Все доступные лекции находятся в материалах курса.</p>${button('Открыть материалы','#lectures')}</div>`;}
async function route() {
  const version=++routeVersion;
  clearInterval(quizTimer);quiz=null;flash=null;
  const raw=location.hash.slice(1),[fullPath,query]=raw.split('?'),parts=fullPath.split('/');
  const selected=parts[0]==='os'?'os':'statistics';
  if(selected==='os')parts.shift();
  const [page,id]=parts;
  currentPath=parts.join('/');
  $('#main').setAttribute('aria-busy','true');
  try {
    let loaded=courseCache.get(selected);
    if(!loaded){
      const response=await fetch(COURSES[selected].file+'?v=20261210-1');
      if(!response.ok)throw Error('load');
      loaded=await response.json();courseCache.set(selected,loaded);
    }
    if(version!==routeVersion)return;
    courseId=selected;data=loaded;lectures=data.lectures;store=readStore();
    bank=lectures.flatMap(l=>l.questions.map((q,i)=>({...q,id:`${l.id}:${i}`,lecture:l.id})));
    header(!page);$('#footer').hidden=page==='exam'||(page==='quiz'&&!!id);document.body.classList.toggle('quiz-active',$('#footer').hidden);
    if(!page)home();else if(page==='lectures')catalog(new URLSearchParams(query).get('q')||'');else if(page==='lecture')lectureView(id);else if(page==='quiz'&&!id)quizHub();else if(page==='quiz')startQuiz(id);else if(page==='exam')startQuiz('all',true);else if(page==='flashcards')flashcards(id||'all');else if(page==='sources')sources();else if(page==='progress')progress();else if(page==='practice'&&courseId==='os')osPractice();else if(page==='scheduling'&&courseId==='os')schedulingView();else notFound();
    document.title=page==='lecture'&&findLecture(id)?`${findLecture(id).title} — ГГНТУ · Экзамены`:`${course().title} — ГГНТУ · Экзамены`;
    document.querySelector('meta[name="description"]').content=data.description;
    window.scrollTo(0,0);
    if($('#source-dialog').open)$('#source-dialog').close();
    $('#main').focus({preventScroll:true});
  } catch(error) {
    if(version!==routeVersion)return;
    $('#main').innerHTML='<div class="container empty-state page"><h1>Не удалось загрузить материалы</h1><p>Проверь подключение и попробуй ещё раз.</p><button class="button primary" id="reload-course">Повторить загрузку</button></div>';
    $('#reload-course').onclick=route;
  } finally {if(version===routeVersion)$('#main').removeAttribute('aria-busy');}
}
document.addEventListener('click',e=>{
  if(e.target.closest('.skip-link')){e.preventDefault();$('#main').focus({preventScroll:true});$('#main').scrollIntoView();return;}
  const saved=e.target.closest('[data-save]');if(saved){const id=saved.dataset.save;store.saved=store.saved.includes(id)?store.saved.filter(x=>x!==id):[...store.saved,id];persist();saved.classList.toggle('is-saved',store.saved.includes(id));saved.setAttribute('aria-pressed',store.saved.includes(id));toast(store.saved.includes(id)?'Лекция сохранена':'Лекция убрана из сохранённого');}
  const source=e.target.closest('[data-source]');if(source)openSource(source.dataset.source);
});
$('#source-dialog').addEventListener('click',e=>{if(e.target===$('#source-dialog'))$('#source-dialog').close();});
window.addEventListener('hashchange',route);
route();
