import { html } from '../shared/html.js';
import { icon } from '../shared/icons.js';
import { courseId } from '../core/state.js';

function osIllustration(l) {
  const drawings = {
    cpu: '<rect x="95" y="23" width="88" height="84" rx="13" class="chart-ring"/><path d="M113 12v11m24-11v11m24-11v11m-48 84v12m24-12v12m24-12v12M83 43h12m-12 23h12m-12 23h12m88-46h13m-13 23h13m-13 23h13" class="chart-axis"/><rect x="118" y="46" width="42" height="38" rx="6"/><path d="M30 46h32m-32 19h22m169-19h29m-29 19h17" class="chart-dash"/>',
    layers:
      '<path d="m139 20 85 29-85 29-85-29zM54 68l85 29 85-29M54 87l85 29 85-29" class="curve"/><circle cx="139" cy="49" r="7" class="chart-dot"/>',
    terminal:
      '<rect x="39" y="17" width="204" height="101" rx="10" class="chart-ring"/><path d="M40 40h201m-182 18 17 14-17 14m28 0h34m28-27h64m-64 17h45m-45 17h58" class="curve"/><g class="chart-dots"><circle cx="56" cy="29" r="3"/><circle cx="67" cy="29" r="3"/><circle cx="78" cy="29" r="3"/></g>',
    folder:
      '<path d="M48 43V26h67l18 17h96v66H48z" class="chart-ring"/><path d="M48 52h181M77 72h57m-57 17h86" class="curve"/><circle cx="205" cy="84" r="7" class="chart-dot"/>',
  };
  return html`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${drawings[l.icon] || drawings.cpu}</svg
    ><span class="illustration-symbol">${icon(l.icon)}</span>`;
}

function mathIllustration(l) {
  let graphic;
  if (l.id.includes('determin'))
    graphic =
      '<path d="M80 23v83m120-83v83" class="curve"/><text x="104" y="49">a</text><text x="162" y="49">b</text><text x="104" y="91">c</text><text x="162" y="91">d</text><path d="m119 51 39 29m0-29-39 29" class="chart-dash"/><text x="207" y="70">Δ</text>';
  else if (l.category === 'Матрицы и определители')
    graphic =
      '<path d="M91 22H76v85h15m98-85h15v85h-15" class="curve"/><text x="99" y="51">a₁₁</text><text x="156" y="51">a₁₂</text><text x="99" y="92">a₂₁</text><text x="156" y="92">a₂₂</text><path d="M93 65h93m-47-35v70" class="chart-axis"/>';
  else if (l.category === 'Линейные системы')
    graphic =
      '<path d="M38 107h207M53 116V14" class="chart-axis"/><path d="m70 100 140-70M70 30l140 70" class="curve"/><path d="M140 65v42M53 65h87" class="chart-dash"/><circle cx="140" cy="65" r="6" class="chart-dot"/><text x="151" y="58">(x, y)</text>';
  else if (l.category === 'Аналитическая геометрия')
    graphic =
      '<path d="M33 105h216M61 118V15" class="chart-axis"/><path d="m44 103 186-76" class="curve"/><circle cx="118" cy="73" r="5" class="chart-dot"/><text x="87" y="119">Ax + By + C = 0</text><path d="m118 73 23 48" class="chart-dash"/>';
  else if (l.id.includes('basis'))
    graphic =
      '<path d="M55 104h178M55 104V17" class="chart-axis"/><path d="M55 104h70m-10-7 10 7-10 7M55 104V56m-7 10 7-10 7 10M55 104l132-68m-13-1 13 1-7 12" class="curve"/><path d="M187 36v68H55" class="chart-dash"/><text x="129" y="123">i</text><text x="38" y="49">j</text><text x="196" y="34">a</text>';
  else if (l.id.includes('product'))
    graphic =
      '<path d="M62 105h150m-10-7 10 7-10 7M62 105l87-83m-13 3 13-3-3 13" class="curve"/><path d="M102 105a40 40 0 0 0-12-29" class="chart-axis"/><text x="107" y="92">φ</text><text x="217" y="107">a</text><text x="155" y="25">b</text><text x="166" y="58">a · b</text>';
  else
    graphic =
      '<path d="M49 103h94m-10-7 10 7-10 7M49 103l53-74m-12 5 12-5-1 13M49 103 196 29m-13-1 13 1-7 12" class="curve"/><path d="m143 103 53-74h-94" class="chart-dash"/><text x="99" y="122">a</text><text x="67" y="54">b</text><text x="145" y="57">a + b</text>';
  return html`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${graphic}</svg
    ><span class="illustration-symbol">${icon(l.icon)}</span>`;
}

function illustration(l, index) {
  const type = l.icon || 'chart';
  if (courseId === 'os' || courseId === 'informatics') return osIllustration(l);
  if (courseId === 'mathematics') return mathIllustration(l);
  let graphic;
  if (type === 'spread' || type === 'mean')
    graphic =
      '<path d="M25 92h230" class="chart-axis"/><path d="M27 89C75 89 83 24 137 24s60 65 116 65" class="curve"/><path d="M137 28v64" class="chart-dash"/><text x="129" y="118">x̄</text><circle cx="137" cy="24" r="6" class="chart-dot"/>';
  else if (type === 'regression')
    graphic =
      '<path d="M30 14v80h225" class="chart-axis"/><path d="m44 83 190-59" class="curve"/><g class="chart-dots"><circle cx="61" cy="73" r="5"/><circle cx="92" cy="76" r="5"/><circle cx="112" cy="58" r="5"/><circle cx="152" cy="59" r="5"/><circle cx="178" cy="37" r="5"/><circle cx="222" cy="30" r="5"/></g><text x="155" y="113">y = a + bx</text>';
  else if (type === 'time')
    graphic =
      '<path d="M25 96h230" class="chart-axis"/><path d="m35 77 44-22 42 13 40-37 40 14 42-29" class="curve"/><g class="chart-dots"><circle cx="35" cy="77" r="5"/><circle cx="79" cy="55" r="5"/><circle cx="121" cy="68" r="5"/><circle cx="161" cy="31" r="5"/><circle cx="201" cy="45" r="5"/><circle cx="243" cy="16" r="5"/></g>';
  else if (type === 'sample')
    graphic =
      '<g class="chart-dots"><circle cx="65" cy="35" r="6"/><circle cx="102" cy="25" r="6"/><circle cx="135" cy="43" r="6"/><circle cx="176" cy="29" r="6"/><circle cx="218" cy="43" r="6"/><circle cx="49" cy="79" r="6"/><circle cx="94" cy="75" r="6"/><circle cx="140" cy="85" r="6"/><circle cx="181" cy="72" r="6"/><circle cx="228" cy="87" r="6"/></g><ellipse cx="116" cy="67" rx="50" ry="42" class="chart-ring"/><text x="185" y="114">n ⊂ N</text>';
  else
    graphic =
      '<path d="M26 96h230" class="chart-axis"/><rect x="45" y="56" width="30" height="39" rx="6"/><rect x="91" y="32" width="30" height="63" rx="6"/><rect x="137" y="17" width="30" height="78" rx="6"/><rect x="183" y="45" width="30" height="50" rx="6"/><path d="M40 43c56-24 110-38 178-12" class="chart-dash"/>';
  return html`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${graphic}</svg
    ><span class="illustration-symbol">${icon(type)}</span>`;
}

export { illustration };
