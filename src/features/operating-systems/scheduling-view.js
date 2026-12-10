import { html } from '../../shared/html.js';
import { $, esc } from '../../shared/dom.js';
import { icon } from '../../shared/icons.js';
import { courseHref } from '../../core/navigation.js';
import { button } from '../../shared/ui.js';
import { simulateSchedule } from './scheduling-engine.js';

function schedulingView() {
  $('#main').innerHTML = html`<div class="container page scheduling-page">
    <div class="breadcrumbs">
      <a href="${courseHref('practice')}">Аттестация и практика</a>${icon('chevron')}<span
        >Планирование</span
      >
    </div>
    <div class="page-heading">
      <span class="eyebrow">Увидеть алгоритм в действии</span>
      <h1>Кому достанется процессор?</h1>
      <p>Меняй параметры процессов и сравнивай очередность, ожидание и время отклика.</p>
    </div>
    <form id="scheduler-form" class="scheduler-form">
      <div class="scheduler-controls">
        <label
          >Алгоритм<select id="schedule-algorithm">
            <option value="fcfs">FCFS — по поступлению</option>
            <option value="sjf">SJF — короткая задача первой</option>
            <option value="srtf">SRTF — меньше остаток</option>
            <option value="rr">Round Robin — по кругу</option>
            <option value="priority">Приоритетный — без вытеснения</option>
          </select></label
        ><label id="quantum-label" hidden
          >Квант<input id="schedule-quantum" type="number" min="1" max="6" value="2" required
        /></label>
      </div>
      <div class="table-scroll">
        <table class="schedule-table">
          <caption>
            Параметры процессов · время в условных единицах
          </caption>
          <thead>
            <tr>
              <th scope="col">Процесс</th>
              <th scope="col">Поступление</th>
              <th scope="col">Длительность</th>
              <th scope="col">Приоритет</th>
            </tr>
          </thead>
          <tbody>
            ${[
              { id: 'A', arrival: 0, burst: 5, priority: 2 },
              { id: 'B', arrival: 1, burst: 3, priority: 1 },
              { id: 'C', arrival: 2, burst: 1, priority: 3 },
            ]
              .map(
                (p, i) =>
                  html`<tr>
                    <th scope="row"><span class="process-tag process-${i}">${p.id}</span></th>
                    ${['arrival', 'burst', 'priority'].map((key, j) => html`<td><input aria-label="${['Поступление', 'Длительность', 'Приоритет'][j]} процесса ${p.id}" data-process="${i}" data-field="${key}" type="number" min="${key === 'arrival' ? 0 : 1}" max="${key === 'priority' ? 5 : 15}" value="${p[key]}" required /></td>`).join('')}
                  </tr>`,
              )
              .join('')}
          </tbody>
        </table>
      </div>
      <div class="schedule-submit">
        <button type="submit" class="button primary">${icon('cpu')}Построить расписание</button
        ><button type="button" class="button secondary" id="schedule-reset">Сбросить пример</button>
      </div>
      <p id="schedule-error" class="schedule-error" role="alert"></p>
    </form>
    <section id="schedule-output" aria-label="Расписание выполнения" aria-live="polite"></section>
    <div class="source-note">
      <h3>Условия учебной модели</h3>
      <p>
        Один процессор, по одному вычислительному участку у процесса, без ввода-вывода и затрат
        переключения. Меньшее число означает более высокий приоритет. При равенстве выбираем по
        поступлению, затем по порядку A, B, C.
      </p>
      <p>
        В Round Robin новые поступления на границе кванта попадают в очередь перед вытесненным
        процессом. Соседние интервалы одного процесса на диаграмме объединены.
      </p>
    </div>
    ${button('Повторить лекцию о процессах', '#lecture/os-processes', 'secondary', 'book')}
  </div>`;
  const descriptions = {
    fcfs: 'FCFS: готовые процессы выполняются по порядку поступления, каждый до завершения.',
    sjf: 'SJF: при освобождении процессора выбирается самая короткая готовая задача. Пришедшая позже короткая задача не вытесняет уже работающую.',
    srtf: 'SRTF: каждую единицу времени выбирается готовая задача с минимальным оставшимся временем. Новый процесс может вытеснить текущий.',
    rr: 'Round Robin: процесс получает не больше одного кванта, затем незавершённый возвращается в конец очереди.',
    priority:
      'Приоритетный алгоритм без вытеснения: из готовых выбирается процесс с наименьшим числом приоритета. Работающий процесс завершается целиком.',
  };
  const form = $('#scheduler-form');
  const render = () => {
    const algorithm = $('#schedule-algorithm').value;
    $('#quantum-label').hidden = algorithm !== 'rr';
    if (!form.reportValidity()) return;
    try {
      const input = ['A', 'B', 'C'].map((id, i) => {
        const p = { id };
        document
          .querySelectorAll(`[data-process="${i}"]`)
          .forEach((el) => (p[el.dataset.field] = el.value === '' ? NaN : Number(el.value)));
        return p;
      });
      const result = simulateSchedule(input, algorithm, Number($('#schedule-quantum').value));
      $('#schedule-error').textContent = '';
      const fmt = (n) => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
      $('#schedule-output').innerHTML = html`<div class="section-heading compact">
          <h2>Диаграмма выполнения</h2>
        </div>
        <p class="schedule-description">${descriptions[algorithm]}</p>
        <div class="gantt-scroll">
          <div
            class="gantt"
            role="img"
            aria-label="${esc(result.segments.map((s) => `${s.id || 'Простой'} с ${s.start} до ${s.end}`).join('; '))}"
          >
            ${result.segments.map((s) => html`<div class="gantt-segment ${s.id ? 'process-' + ['A', 'B', 'C'].indexOf(s.id) : 'process-idle'}" style="flex:${s.end - s.start}"><strong>${s.id || '—'}</strong><span>${s.start}–${s.end}</span></div>`).join('')}
          </div>
        </div>
        <div class="schedule-metrics">
          <div><span>Среднее ожидание</span><strong>${fmt(result.averageWaiting)}</strong></div>
          <div><span>Средний оборот</span><strong>${fmt(result.averageTurnaround)}</strong></div>
          <div><span>Средний отклик</span><strong>${fmt(result.averageResponse)}</strong></div>
        </div>
        <div class="table-scroll">
          <table class="schedule-table result-table">
            <caption>
              Показатели каждого процесса
            </caption>
            <thead>
              <tr>
                <th scope="col">Процесс</th>
                <th scope="col">Первый запуск</th>
                <th scope="col">Завершение</th>
                <th scope="col">Оборот</th>
                <th scope="col">Ожидание</th>
                <th scope="col">Отклик</th>
              </tr>
            </thead>
            <tbody>
              ${result.results
                .map(
                  (p, i) =>
                    html`<tr>
                      <th scope="row"><span class="process-tag process-${i}">${p.id}</span></th>
                      <td>${p.first}</td>
                      <td>${p.finish}</td>
                      <td>${p.turnaround}</td>
                      <td>${p.waiting}</td>
                      <td>${p.response}</td>
                    </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div class="formula-box">
          <span>Проверь расчёт</span>
          <div>
            Оборот = завершение − поступление<br />Ожидание = оборот − длительность<br />Отклик =
            первый запуск − поступление
          </div>
        </div>`;
    } catch (error) {
      $('#schedule-error').textContent = error.message;
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    render();
  };
  $('#schedule-algorithm').onchange = render;
  $('#schedule-reset').onclick = () => {
    form.reset();
    render();
  };
  render();
}

export { schedulingView };
