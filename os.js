'use strict';

function osIllustration(l) {
  const drawings={
    cpu:'<rect x="95" y="23" width="88" height="84" rx="13" class="chart-ring"/><path d="M113 12v11m24-11v11m24-11v11m-48 84v12m24-12v12m24-12v12M83 43h12m-12 23h12m-12 23h12m88-46h13m-13 23h13m-13 23h13" class="chart-axis"/><rect x="118" y="46" width="42" height="38" rx="6"/><path d="M30 46h32m-32 19h22m169-19h29m-29 19h17" class="chart-dash"/>',
    layers:'<path d="m139 20 85 29-85 29-85-29zM54 68l85 29 85-29M54 87l85 29 85-29" class="curve"/><circle cx="139" cy="49" r="7" class="chart-dot"/>',
    terminal:'<rect x="39" y="17" width="204" height="101" rx="10" class="chart-ring"/><path d="M40 40h201m-182 18 17 14-17 14m28 0h34m28-27h64m-64 17h45m-45 17h58" class="curve"/><g class="chart-dots"><circle cx="56" cy="29" r="3"/><circle cx="67" cy="29" r="3"/><circle cx="78" cy="29" r="3"/></g>',
    folder:'<path d="M48 43V26h67l18 17h96v66H48z" class="chart-ring"/><path d="M48 52h181M77 72h57m-57 17h86" class="curve"/><circle cx="205" cy="84" r="7" class="chart-dot"/>'
  };
  return `<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">${drawings[l.icon]||drawings.cpu}</svg><span class="illustration-symbol">${icon(l.icon)}</span>`;
}

function osSources() {
  $('#main').innerHTML=`<div class="container page"><div class="page-heading"><span class="eyebrow">${esc(course().title)}</span><h1>Всё для подготовки</h1><p>Конспекты лекций, вопросы рубежной аттестации и самостоятельная работа.</p></div><div class="resource-grid">${data.sourceDocuments.map(d=>`<article class="resource-card"><span class="how-icon ${d.route==='scheduling'?'mint':'purple'}">${icon(d.route==='scheduling'?'cpu':'book')}</span><h2>${esc(d.title)}</h2><p>${esc(d.description)}</p>${button('Открыть',`#${d.route}`,'secondary','chevron')}</article>`).join('')}</div><div class="section-heading compact"><div><h2>Лекции по порядку</h2><p>Учебное изложение основных тем из презентаций преподавателя.</p></div></div><div class="course-source-list">${lectures.map(l=>`<article><span class="source-number">${String(l.number).padStart(2,'0')}</span><div><h3><a href="${courseHref(`lecture/${l.id}`)}">${esc(l.title)}</a></h3><p>${esc(l.original)} · ${l.slideCount} слайдов</p></div><a class="text-link" href="${courseHref(`lecture/${l.id}`)}" aria-label="Читать: ${esc(l.title)}">Читать ${icon('chevron')}</a></article>`).join('')}</div><div class="source-note"><h3>Как пользоваться материалами</h3><p>После каждой лекции пройди квиз и повтори определения на карточках. Для устной аттестации используй планы ответов: сначала вспомни тему самостоятельно, затем открой подсказку.</p></div></div>`;
}

function osPractice() {
  store.reviewed=Array.isArray(store.reviewed)?store.reviewed:[];
  $('#main').innerHTML=`<div class="container page practice-page"><div class="page-heading"><span class="eyebrow">От теории к ответу на экзамене</span><h1>Аттестация и практика</h1><p>30 вопросов к первой рубежной аттестации и задания для самостоятельной работы.</p></div><div class="notice">${icon('cards')}<p>Сформулируй ответ своими словами. Открой план, проверь ключевые понятия и отметь тему, которую уже можешь объяснить.</p></div><div class="practice-actions">${button('Тренажёр планирования','#scheduling','primary','cpu')}${button('Квиз по всему курсу','#quiz/all','secondary','bolt')}</div><div class="section-heading compact"><h2>Вопросы к аттестации</h2><span id="assessment-count" class="muted" aria-live="polite"></span></div><div class="assessment-list">${data.assessment.map(q=>`<details class="assessment-item"><summary><span class="source-number">${String(q.number).padStart(2,'0')}</span><span>${esc(q.title)}</span>${icon('chevron')}</summary><div class="assessment-answer"><span class="eyebrow">План ответа</span><p>${esc(q.answer)}</p><a class="text-link" href="${courseHref(`lecture/${q.lecture}`)}">Повторить лекцию ${icon('chevron')}</a><label class="assessment-check"><input type="checkbox" data-reviewed="${q.number}" ${store.reviewed.includes(q.number)?'checked':''}>Могу объяснить самостоятельно</label></div></details>`).join('')}</div><section class="homework-section"><div class="page-heading"><span class="eyebrow">Самостоятельная работа · до 10 баллов</span><h2>Исследуй свою ОС</h2><p>Выбери Windows или Linux, выполни задания на своём компьютере и подготовь отчёт.</p></div><div class="homework-grid">${data.homework.map((h,i)=>`<article class="homework-card"><div class="homework-top"><span>Задание ${i+1}</span><b>${h.points} ${plural(h.points,['балл','балла','баллов'])}</b></div><h3>${esc(h.title)}</h3><ol>${h.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ol></article>`).join('')}</div><div class="notice">${icon('terminal')}<p>Для команд и сценария повтори лекции по CMD/PowerShell или Bash. При сравнении замеров сохраняй одинаковые условия и объясняй наблюдения, а не только показывай снимки экрана.</p></div><div class="practice-actions">${button('CMD и PowerShell','#lecture/os-powershell','secondary','terminal')}${button('Команды и Bash','#lecture/os-bash','secondary','terminal')}</div></section></div>`;
  const count=()=>$('#assessment-count').textContent=`Могу объяснить: ${store.reviewed.length} из ${data.assessment.length}`;
  document.querySelectorAll('[data-reviewed]').forEach(input=>input.onchange=()=>{
    const n=Number(input.dataset.reviewed);
    store.reviewed=input.checked?[...new Set([...store.reviewed,n])]:store.reviewed.filter(x=>x!==n);
    persist();count();
  });count();
}

/* A single CPU, integer arrival/burst times, no I/O or context-switch cost.
   Equal keys are resolved by arrival time, then the displayed row order. */
function simulateSchedule(input,algorithm,quantum=2) {
  if(!['fcfs','sjf','srtf','rr','priority'].includes(algorithm))throw Error('Неизвестный алгоритм');
  if(!Number.isInteger(quantum)||quantum<1||quantum>6)throw Error('Квант: целое число от 1 до 6');
  if(!input.length||input.length>5)throw Error('Нужно от 1 до 5 процессов');
  const jobs=input.map((p,index)=>{
    if(!Number.isInteger(p.arrival)||p.arrival<0||p.arrival>15||!Number.isInteger(p.burst)||p.burst<1||p.burst>15||!Number.isInteger(p.priority)||p.priority<1||p.priority>5)throw Error('Проверь целые значения: поступление 0–15, длительность 1–15, приоритет 1–5.');
    return {...p,index,remaining:p.burst,first:null,finish:null};
  });
  const segments=[];
  const append=(id,start,end)=>{
    const last=segments.at(-1);
    if(last&&last.id===id&&last.end===start)last.end=end;
    else segments.push({id,start,end});
  };
  let time=0,done=0;
  const run=(job,duration)=>{
    if(job.first===null)job.first=time;
    append(job.id,time,time+duration);time+=duration;job.remaining-=duration;
    if(job.remaining===0){job.finish=time;done++;}
  };
  if(algorithm==='rr') {
    const pending=[...jobs].sort((a,b)=>a.arrival-b.arrival||a.index-b.index),queue=[];
    const enqueue=()=>{while(pending.length&&pending[0].arrival<=time)queue.push(pending.shift());};
    while(done<jobs.length) {
      enqueue();
      if(!queue.length){const next=pending[0].arrival;append(null,time,next);time=next;enqueue();}
      const job=queue.shift();run(job,Math.min(quantum,job.remaining));
      // Arrivals during the quantum enter before the preempted process.
      enqueue();if(job.remaining)queue.push(job);
    }
  } else {
    while(done<jobs.length) {
      const ready=jobs.filter(p=>p.remaining&&p.arrival<=time);
      if(!ready.length){const next=Math.min(...jobs.filter(p=>p.remaining).map(p=>p.arrival));append(null,time,next);time=next;continue;}
      ready.sort((a,b)=>{
        const key=algorithm==='sjf'?a.burst-b.burst:algorithm==='srtf'?a.remaining-b.remaining:algorithm==='priority'?a.priority-b.priority:0;
        return key||a.arrival-b.arrival||a.index-b.index;
      });
      run(ready[0],algorithm==='srtf'?1:ready[0].remaining);
    }
  }
  const results=jobs.map(p=>({id:p.id,arrival:p.arrival,burst:p.burst,first:p.first,finish:p.finish,turnaround:p.finish-p.arrival,waiting:p.finish-p.arrival-p.burst,response:p.first-p.arrival}));
  const average=field=>results.reduce((n,p)=>n+p[field],0)/results.length;
  return {segments,results,total:time,averageWaiting:average('waiting'),averageTurnaround:average('turnaround'),averageResponse:average('response')};
}

function schedulingView() {
  $('#main').innerHTML=`<div class="container page scheduling-page"><div class="breadcrumbs"><a href="${courseHref('practice')}">Аттестация и практика</a>${icon('chevron')}<span>Планирование</span></div><div class="page-heading"><span class="eyebrow">Увидеть алгоритм в действии</span><h1>Кому достанется процессор?</h1><p>Меняй параметры процессов и сравнивай очередность, ожидание и время отклика.</p></div><form id="scheduler-form" class="scheduler-form"><div class="scheduler-controls"><label>Алгоритм<select id="schedule-algorithm"><option value="fcfs">FCFS — по поступлению</option><option value="sjf">SJF — короткая задача первой</option><option value="srtf">SRTF — меньше остаток</option><option value="rr">Round Robin — по кругу</option><option value="priority">Приоритетный — без вытеснения</option></select></label><label id="quantum-label" hidden>Квант<input id="schedule-quantum" type="number" min="1" max="6" value="2" required></label></div><div class="table-scroll"><table class="schedule-table"><caption>Параметры процессов · время в условных единицах</caption><thead><tr><th scope="col">Процесс</th><th scope="col">Поступление</th><th scope="col">Длительность</th><th scope="col">Приоритет</th></tr></thead><tbody>${[{id:'A',arrival:0,burst:5,priority:2},{id:'B',arrival:1,burst:3,priority:1},{id:'C',arrival:2,burst:1,priority:3}].map((p,i)=>`<tr><th scope="row"><span class="process-tag process-${i}">${p.id}</span></th>${['arrival','burst','priority'].map((key,j)=>`<td><input aria-label="${['Поступление','Длительность','Приоритет'][j]} процесса ${p.id}" data-process="${i}" data-field="${key}" type="number" min="${key==='arrival'?0:1}" max="${key==='priority'?5:15}" value="${p[key]}" required></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="schedule-submit"><button type="submit" class="button primary">${icon('cpu')}Построить расписание</button><button type="button" class="button secondary" id="schedule-reset">Сбросить пример</button></div><p id="schedule-error" class="schedule-error" role="alert"></p></form><section id="schedule-output" aria-label="Расписание выполнения" aria-live="polite"></section><div class="source-note"><h3>Условия учебной модели</h3><p>Один процессор, по одному вычислительному участку у процесса, без ввода-вывода и затрат переключения. Меньшее число означает более высокий приоритет. При равенстве выбираем по поступлению, затем по порядку A, B, C.</p><p>В Round Robin новые поступления на границе кванта попадают в очередь перед вытесненным процессом. Соседние интервалы одного процесса на диаграмме объединены.</p></div>${button('Повторить лекцию о процессах','#lecture/os-processes','secondary','book')}</div>`;
  const descriptions={
    fcfs:'FCFS: готовые процессы выполняются по порядку поступления, каждый до завершения.',
    sjf:'SJF: при освобождении процессора выбирается самая короткая готовая задача. Пришедшая позже короткая задача не вытесняет уже работающую.',
    srtf:'SRTF: каждую единицу времени выбирается готовая задача с минимальным оставшимся временем. Новый процесс может вытеснить текущий.',
    rr:'Round Robin: процесс получает не больше одного кванта, затем незавершённый возвращается в конец очереди.',
    priority:'Приоритетный алгоритм без вытеснения: из готовых выбирается процесс с наименьшим числом приоритета. Работающий процесс завершается целиком.'
  };
  const form=$('#scheduler-form');
  const render=()=>{
    const algorithm=$('#schedule-algorithm').value;
    $('#quantum-label').hidden=algorithm!=='rr';
    if(!form.reportValidity())return;
    try {
      const input=['A','B','C'].map((id,i)=>{
        const p={id};document.querySelectorAll(`[data-process="${i}"]`).forEach(el=>p[el.dataset.field]=el.value===''?NaN:Number(el.value));return p;
      });
      const result=simulateSchedule(input,algorithm,Number($('#schedule-quantum').value));
      $('#schedule-error').textContent='';
      const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2});
      $('#schedule-output').innerHTML=`<div class="section-heading compact"><h2>Диаграмма выполнения</h2></div><p class="schedule-description">${descriptions[algorithm]}</p><div class="gantt-scroll"><div class="gantt" role="img" aria-label="${esc(result.segments.map(s=>`${s.id||'Простой'} с ${s.start} до ${s.end}`).join('; '))}">${result.segments.map(s=>`<div class="gantt-segment ${s.id?'process-'+['A','B','C'].indexOf(s.id):'process-idle'}" style="flex:${s.end-s.start}"><strong>${s.id||'—'}</strong><span>${s.start}–${s.end}</span></div>`).join('')}</div></div><div class="schedule-metrics"><div><span>Среднее ожидание</span><strong>${fmt(result.averageWaiting)}</strong></div><div><span>Средний оборот</span><strong>${fmt(result.averageTurnaround)}</strong></div><div><span>Средний отклик</span><strong>${fmt(result.averageResponse)}</strong></div></div><div class="table-scroll"><table class="schedule-table result-table"><caption>Показатели каждого процесса</caption><thead><tr><th scope="col">Процесс</th><th scope="col">Первый запуск</th><th scope="col">Завершение</th><th scope="col">Оборот</th><th scope="col">Ожидание</th><th scope="col">Отклик</th></tr></thead><tbody>${result.results.map((p,i)=>`<tr><th scope="row"><span class="process-tag process-${i}">${p.id}</span></th><td>${p.first}</td><td>${p.finish}</td><td>${p.turnaround}</td><td>${p.waiting}</td><td>${p.response}</td></tr>`).join('')}</tbody></table></div><div class="formula-box"><span>Проверь расчёт</span><div>Оборот = завершение − поступление<br>Ожидание = оборот − длительность<br>Отклик = первый запуск − поступление</div></div>`;
    }catch(error){$('#schedule-error').textContent=error.message;}
  };
  form.onsubmit=e=>{e.preventDefault();render();};
  $('#schedule-algorithm').onchange=render;
  $('#schedule-reset').onclick=()=>{form.reset();render();};render();
}
