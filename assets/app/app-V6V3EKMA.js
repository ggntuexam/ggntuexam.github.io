var a=(e,t=document)=>t.querySelector(e),n=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function i(e,...t){return e.reduce((r,s,c)=>r+s+(c<t.length?String(t[c]):""),"")}var q={statistics:{facultyId:"ipit",year:2,title:"\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043C\u0435\u0442\u043E\u0434\u044B \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445",short:"\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",manifest:"content/statistics/course.json",storage:"statistica-progress-v1",categories:["\u041E\u0441\u043D\u043E\u0432\u044B","\u0410\u043D\u0430\u043B\u0438\u0437 \u0434\u0430\u043D\u043D\u044B\u0445","\u0421\u0432\u044F\u0437\u0438 \u0438 \u043C\u043E\u0434\u0435\u043B\u0438"]},os:{facultyId:"ipit",year:2,title:"\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0441\u0440\u0435\u0434\u044B",short:"\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B",manifest:"content/operating-systems/course.json",storage:"ggntu-os-progress-v1",categories:["\u041E\u0441\u043D\u043E\u0432\u044B \u041E\u0421","\u0420\u0435\u0441\u0443\u0440\u0441\u044B \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430","Windows \u0438 Linux"]}};var I={ipit:{short:"\u0418\u041F\u0418\u0422",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u043F\u0440\u0438\u043A\u043B\u0430\u0434\u043D\u044B\u0445 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"},oil:{short:"\u041D\u0435\u0444\u0442\u044C \u0438 \u0433\u0430\u0437",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u043D\u0435\u0444\u0442\u0438 \u0438 \u0433\u0430\u0437\u0430"},economy:{short:"\u0426\u0438\u0444\u0440\u043E\u0432\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0430",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0438 \u0438 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430"},architecture:{short:"\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0438 \u0434\u0438\u0437\u0430\u0439\u043D",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430, \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u044B \u0438 \u0434\u0438\u0437\u0430\u0439\u043D\u0430"},energy:{short:"\u042D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0430",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0438"},spo:{short:"\u0424\u0421\u041F\u041E",title:"\u0424\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u044F"}},ie=[1,2,3,4,5,6],U={facultyId:"ipit",year:2};function le(e){let t=e.get("faculty"),r=Number(e.get("year"));return{facultyId:Object.hasOwn(I,t)?t:U.facultyId,year:ie.includes(r)?r:U.year}}function R(e){return`#program?faculty=${encodeURIComponent(e.facultyId)}&year=${e.year}`}function N(e){return Object.entries(q).filter(([,t])=>t.facultyId===e.facultyId&&t.year===e.year)}function Y(e){return e==="os"?"#os":"#"}var $="statistics",z={...U},O="",w,v=[],J=[],l,L=()=>q[$],k=e=>v.find(t=>t.id===e),P=e=>Math.max(0,...l.attempts.filter(t=>t.topic===e).map(t=>Math.round(t.score/t.total*100))),de=e=>w.sources.find(t=>t.page===e)?.file||"";function pe(e,t,r,s){$=e,z={facultyId:q[e].facultyId,year:q[e].year},O=s,w=t,v=t.lectures,l=r,J=v.flatMap(c=>c.questions.map((d,p)=>({...d,id:`${c.id}:${p}`,lecture:c.id})))}function ue(e){$=null,z=e,O="program",w=null,v=[],J=[],l={read:[],saved:[],attempts:[],known:[]}}function m(e=""){return e=e.replace(/^#/,""),e==="main"||e.startsWith("section-")?"#"+e:$?"#"+($==="os"?"os"+(e?"/":""):"")+e:R(z)}function me(e){let[t,r=""]=e.replace(/^#/,"").split("?"),s=t.split("/"),c=s[0]==="os"?"os":"statistics";c==="os"&&s.shift();let[d="",p]=s;return{courseId:c,page:d,id:p,path:s.join("/"),query:new URLSearchParams(r)}}var X=new Map;async function he(e){let t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw new Error(`Could not load content: ${t.status}`);return t.json()}async function Pe(e){let t=new URL(q[e].manifest,document.baseURI),r=await he(t),s=await Promise.all(r.lectures.map(c=>he(new URL(c,t))));return{...r,lectures:s}}function fe(e){return X.has(e)||X.set(e,Pe(e).catch(t=>{throw X.delete(e),t})),X.get(e)}var ve={university:'<path d="m3 9 9-6 9 6M4 10h16M6 10v9m6-9v9m6-9v9M3 21h18"/><path d="M11 7h2"/>',graduation:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6m4-2v7"/>',book:'<path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z"/><path d="M22 4h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5z"/>',search:'<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 4.5 4.5"/>',bolt:'<path d="m14 2-10 12h7l-1 8 10-12h-7z"/>',check:'<path d="m5 12 4 4 10-10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cards:'<rect x="7" y="4" width="13" height="17" rx="3"/><path d="m6 18-3-1 2-14 11-1 1 2M11 10h5m-5 4h3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',chart:'<path d="M4 4v16h17M8 16v-4m5 4V7m5 9v-6"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',mean:'<path d="M5 5h14M5 9l5 6-5 6m14-12-5 6 5 6"/>',spread:'<path d="M2 19h20M3 17C7 17 7 5 12 5s5 12 9 12M12 4v15"/>',sample:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="9" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="16" cy="15" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="12" cy="12" r="2"/>',regression:'<path d="M3 3v18h18M6 17 20 5"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="13" r="1"/><circle cx="16" cy="6" r="1"/>',time:'<path d="M3 19h18M4 15l5-6 5 3 6-8"/><path d="M16 4h4v4"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',chevron:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m14 5-7 7 7 7"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8"/>',bookmark:'<path d="M6 3h12v19l-6-4-6 4z"/>',rotate:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><path d="M10 10h4v4h-4z"/>',terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',trophy:'<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 5 4m7-7h4v3a4 4 0 0 1-5 4m-3 1v6m-4 2h8"/>'},o=(e,t="")=>`<svg class="icon ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ve[e]||ve.book}</svg>`;function j(e){a("#toast").textContent=e,a("#toast").classList.add("visible"),window.clearTimeout(j.timer),j.timer=window.setTimeout(()=>a("#toast").classList.remove("visible"),2700)}var g=(e,t,r="primary",s="")=>i`<a class="button ${r}" href="${m(t)}">${s?o(s):""}${e}</a>`;function $e(e){try{let t=JSON.parse(localStorage.getItem(q[e].storage));return{read:[],saved:[],attempts:[],known:[],...t}}catch{return{read:[],saved:[],attempts:[],known:[]}}}function C(){try{localStorage.setItem(L().storage,JSON.stringify(l))}catch{j("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441.")}let e=a(".progress-dot"),t=a(".nav-progress");e&&(e.textContent=`${l.read.length}/${v.length}`),t&&t.setAttribute("aria-label",`\u041C\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441: ${l.read.length} \u0438\u0437 ${v.length} \u0442\u0435\u043C \u0438\u0437\u0443\u0447\u0435\u043D\u043E`)}var ge={statistics:"chart",os:"cpu"};function be(){let e=N(z);return Z({id:"course",label:"\u041F\u0440\u0435\u0434\u043C\u0435\u0442",name:q[$]?.title||(e.length?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442":"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432"),symbol:ge[$]||"book",menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442",options:e.map(([t,r])=>({href:Y(t),title:r.short,description:r.title,symbol:ge[t],current:t===$})),empty:"\u0414\u043B\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442\u0430 \u0438 \u043A\u0443\u0440\u0441\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."})}function Z({id:e,label:t,name:r,symbol:s,menuLabel:c,options:d,empty:p}){return i`<div class="course-picker study-picker-${e}">
    <button
      type="button"
      class="course-trigger"
      id="${e}-picker"
      aria-label="Выбрать ${t.toLocaleLowerCase("ru")}. Сейчас: ${n(r)}"
      aria-expanded="false"
      aria-controls="${e}-menu"
    >
      <span class="course-trigger-icon">${o(s)}</span>
      <span class="course-trigger-copy"
        ><span class="course-trigger-label">${t}</span>
        <span class="course-trigger-name">${n(r)}</span></span
      >
      <span class="course-trigger-chevron">${o("chevron")}</span>
    </button>
    <nav
      class="course-menu"
      id="${e}-menu"
      aria-label="Выбор ${e==="course"?"\u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430":e==="faculty"?"\u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442\u0430":"\u043A\u0443\u0440\u0441\u0430"}"
      hidden
    >
      <p class="course-menu-label">${c}</p>
      ${d.length?d.map(u=>i`<a
                    class="course-option"
                    href="${u.href}"
                    ${u.current?'aria-current="true"':""}
                  >
                    <span class="course-option-icon">${o(u.symbol)}</span>
                    <span class="course-option-copy"
                      ><span class="course-option-title">${n(u.title)}</span>
                      <span class="course-option-description"
                        >${n(u.description)}</span
                      ></span
                    >
                    <span class="course-option-status"
                      >${o(u.current?"check":"chevron")}
                      ${u.current?'<span class="sr-only">\u0412\u044B\u0431\u0440\u0430\u043D</span>':""}</span
                    >
                  </a>`).join(""):i`<p class="study-picker-empty">${n(p)}</p>`}
    </nav>
  </div>`}function ye(e){let t=e.querySelector(".course-trigger"),r=e.querySelector(".course-menu"),s=[...r.querySelectorAll("a")],c=new window.AbortController,{signal:d}=c,p=(u,S=!1)=>{t.setAttribute("aria-expanded",String(u)),r.hidden=!u,S&&t.focus()};return t.addEventListener("click",()=>p(r.hidden),{signal:d}),e.addEventListener("keydown",u=>{if(u.key==="Escape"&&!r.hidden)u.preventDefault(),p(!1,!0);else if(s.length&&["ArrowDown","ArrowUp","Home","End"].includes(u.key)){u.preventDefault(),p(!0);let S=s.indexOf(document.activeElement),T=u.key==="Home"?0:u.key==="End"?s.length-1:u.key==="ArrowDown"?(S+1)%s.length:(S<0?s.length-1:S-1+s.length)%s.length;s[T].focus()}},{signal:d}),r.addEventListener("click",u=>{u.target.closest("a")&&p(!1)},{signal:d}),document.addEventListener("pointerdown",u=>{e.contains(u.target)||p(!1)},{signal:d}),document.addEventListener("focusin",u=>{e.contains(u.target)||p(!1)},{signal:d}),()=>c.abort()}function xe(){let{facultyId:e,year:t}=z;return i`<section class="study-context" aria-label="Факультет, курс и предмет">
    ${Z({id:"faculty",label:"\u0424\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442",name:I[e].short,symbol:"university",menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442",options:Object.entries(I).map(([r,s])=>({href:R({facultyId:r,year:t}),title:s.short,description:s.title,symbol:"university",current:r===e}))})}
    ${Z({id:"year",label:"\u041A\u0443\u0440\u0441",name:`${t} \u043A\u0443\u0440\u0441`,symbol:"graduation",menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u0443\u0440\u0441",options:ie.map(r=>({href:R({facultyId:e,year:r}),title:`${r} \u043A\u0443\u0440\u0441`,description:N({facultyId:e,year:r}).length?"\u0415\u0441\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B":"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B",symbol:"graduation",current:r===t}))})}
    ${be()}
  </section>`}function we(e){let t=[...e.querySelectorAll(".course-picker")].map(ye);return()=>t.forEach(r=>r())}var ke=()=>{};function ce(e=!1){ke(),a("#header").className=`header ${e?"on-purple":""}`,a("#header").innerHTML=i`<div class="nav-wrap">
      <div class="nav-identity">
        <a class="brand" href="${m("")}" aria-label="ГГНТУ — Экзамены, главная"
          ><span class="brand-symbol"
            ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
          >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
        >
      </div>
      ${$?i`<nav class="desktop-nav" aria-label="Основная навигация">
                <a
                  href="${m("lectures")}"
                  class="${O.startsWith("lecture")?"active":""}"
                  >Материалы</a
                ><a
                  href="${m("quiz")}"
                  class="${O.startsWith("quiz")?"active":""}"
                  >Квизы</a
                ><a
                  href="${m("flashcards")}"
                  class="${O.startsWith("flashcards")?"active":""}"
                  >Карточки</a
                ><a href="${m("sources")}"
                  >${$==="os"?"\u041A\u0443\u0440\u0441 \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430":"\u041A\u043E\u043D\u0441\u043F\u0435\u043A\u0442"}</a
                >
              </nav>
              <a
                class="nav-progress"
                href="${m("progress")}"
                aria-label="Мой прогресс: ${l.read.length} из ${v.length} тем изучено"
                >${o("chart")}<span>Мой прогресс</span
                ><span class="progress-dot">${l.read.length}/${v.length}</span></a
              ><button
                class="mobile-menu icon-button"
                aria-label="Открыть меню"
                aria-expanded="false"
              >
                ${o("menu")}
              </button> `:""}
    </div>
    ${xe()}
    <nav class="mobile-nav" aria-label="Мобильная навигация" hidden>
      <a href="${m("lectures")}">Материалы</a><a href="${m("quiz")}">Квизы</a
      ><a href="${m("flashcards")}">Карточки</a
      ><a href="${m("sources")}">${$==="os"?"\u041A\u0443\u0440\u0441 \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430":"\u041A\u043E\u043D\u0441\u043F\u0435\u043A\u0442"}</a
      ><a href="${m("progress")}">Мой прогресс</a>
    </nav>`,ke=we(a(".study-context")),a(".mobile-menu")&&(a(".mobile-menu").onclick=t=>{let r=t.currentTarget.getAttribute("aria-expanded")==="true";t.currentTarget.setAttribute("aria-expanded",!r),a(".mobile-nav").hidden=r})}function ne(){if(!$){a("#footer").innerHTML=i`<div class="footer-wrap program-footer">
      <a class="brand" href="${m()}">ГГНТУ · Экзамены</a>
      <p>Материалы для твоего факультета и курса.<br />Выбирай предмет и готовься в своём темпе.</p>
      <span class="footer-note">Сделано для подготовки к экзамену</span>
    </div>`;return}a("#footer").innerHTML=i`<div class="footer-wrap">
    <a class="brand" href="${m("")}"
      ><span class="brand-symbol"
        ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
      >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
    >
    <p>${n(L().title)}.<br />Твой конспект. Твой темп. Твой результат.</p>
    <div>
      <a href="${m("sources")}"
        >${$==="os"?"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0437\u0430\u0434\u0430\u043D\u0438\u044F":"23 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430"}</a
      ><a href="${m("progress")}">Прогресс на этом устройстве</a>
    </div>
    <span class="footer-note">Сделано для подготовки к экзамену</span>
  </div>`}var D=(e,t)=>t[e%10===1&&e%100!==11?0:e%10>=2&&e%10<=4&&(e%100<12||e%100>14)?1:2],G=e=>`${e} ${D(e,["\u0432\u043E\u043F\u0440\u043E\u0441","\u0432\u043E\u043F\u0440\u043E\u0441\u0430","\u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432"])}`,K=e=>`${e} \u043C\u0438\u043D`,Me=e=>{let t=[...e];for(let r=t.length-1;r>0;r--){let s=Math.floor(Math.random()*(r+1));[t[r],t[s]]=[t[s],t[r]]}return t};var ee=e=>$==="os"?`\u041B\u0435\u043A\u0446\u0438\u044F ${e.number} \xB7 ${e.slideCount} \u0441\u043B\u0430\u0439\u0434\u043E\u0432`:`${e.pages.length} ${D(e.pages.length,["\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430","\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B","\u0441\u0442\u0440\u0430\u043D\u0438\u0446"])} \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430`;function Ve(e){let t={cpu:'<rect x="95" y="23" width="88" height="84" rx="13" class="chart-ring"/><path d="M113 12v11m24-11v11m24-11v11m-48 84v12m24-12v12m24-12v12M83 43h12m-12 23h12m-12 23h12m88-46h13m-13 23h13m-13 23h13" class="chart-axis"/><rect x="118" y="46" width="42" height="38" rx="6"/><path d="M30 46h32m-32 19h22m169-19h29m-29 19h17" class="chart-dash"/>',layers:'<path d="m139 20 85 29-85 29-85-29zM54 68l85 29 85-29M54 87l85 29 85-29" class="curve"/><circle cx="139" cy="49" r="7" class="chart-dot"/>',terminal:'<rect x="39" y="17" width="204" height="101" rx="10" class="chart-ring"/><path d="M40 40h201m-182 18 17 14-17 14m28 0h34m28-27h64m-64 17h45m-45 17h58" class="curve"/><g class="chart-dots"><circle cx="56" cy="29" r="3"/><circle cx="67" cy="29" r="3"/><circle cx="78" cy="29" r="3"/></g>',folder:'<path d="M48 43V26h67l18 17h96v66H48z" class="chart-ring"/><path d="M48 52h181M77 72h57m-57 17h86" class="curve"/><circle cx="205" cy="84" r="7" class="chart-dot"/>'};return i`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${t[e.icon]||t.cpu}</svg
    ><span class="illustration-symbol">${o(e.icon)}</span>`}function Le(e,t){let r=e.icon||"chart";if($==="os")return Ve(e);let s;return r==="spread"||r==="mean"?s='<path d="M25 92h230" class="chart-axis"/><path d="M27 89C75 89 83 24 137 24s60 65 116 65" class="curve"/><path d="M137 28v64" class="chart-dash"/><text x="129" y="118">x\u0304</text><circle cx="137" cy="24" r="6" class="chart-dot"/>':r==="regression"?s='<path d="M30 14v80h225" class="chart-axis"/><path d="m44 83 190-59" class="curve"/><g class="chart-dots"><circle cx="61" cy="73" r="5"/><circle cx="92" cy="76" r="5"/><circle cx="112" cy="58" r="5"/><circle cx="152" cy="59" r="5"/><circle cx="178" cy="37" r="5"/><circle cx="222" cy="30" r="5"/></g><text x="155" y="113">y = a + bx</text>':r==="time"?s='<path d="M25 96h230" class="chart-axis"/><path d="m35 77 44-22 42 13 40-37 40 14 42-29" class="curve"/><g class="chart-dots"><circle cx="35" cy="77" r="5"/><circle cx="79" cy="55" r="5"/><circle cx="121" cy="68" r="5"/><circle cx="161" cy="31" r="5"/><circle cx="201" cy="45" r="5"/><circle cx="243" cy="16" r="5"/></g>':r==="sample"?s='<g class="chart-dots"><circle cx="65" cy="35" r="6"/><circle cx="102" cy="25" r="6"/><circle cx="135" cy="43" r="6"/><circle cx="176" cy="29" r="6"/><circle cx="218" cy="43" r="6"/><circle cx="49" cy="79" r="6"/><circle cx="94" cy="75" r="6"/><circle cx="140" cy="85" r="6"/><circle cx="181" cy="72" r="6"/><circle cx="228" cy="87" r="6"/></g><ellipse cx="116" cy="67" rx="50" ry="42" class="chart-ring"/><text x="185" y="114">n \u2282 N</text>':s='<path d="M26 96h230" class="chart-axis"/><rect x="45" y="56" width="30" height="39" rx="6"/><rect x="91" y="32" width="30" height="63" rx="6"/><rect x="137" y="17" width="30" height="78" rx="6"/><rect x="183" y="45" width="30" height="50" rx="6"/><path d="M40 43c56-24 110-38 178-12" class="chart-dash"/>',i`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${s}</svg
    ><span class="illustration-symbol">${o(r)}</span>`}function Q(e,t=0){let r=l.read.includes(e.id);return i`<article class="lesson-card">
    <a
      class="lesson-art ${n(e.color||"purple")}"
      href="${m(`lecture/${e.id}`)}"
      tabindex="-1"
      aria-hidden="true"
      >${Le(e,t)}<span class="art-label">${n(e.category)}</span
      >${r?i`<span class="read-chip">${o("check")}Изучено</span>`:""}</a
    >
    <div class="lesson-card-body">
      <div class="lesson-meta">
        <span>${o("book")}${ee(e)}</span
        ><button
          class="save-button icon-button ${l.saved.includes(e.id)?"is-saved":""}"
          data-save="${e.id}"
          aria-label="${l.saved.includes(e.id)?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043B\u0435\u043A\u0446\u0438\u044E"}: ${n(e.title)}"
          aria-pressed="${l.saved.includes(e.id)}"
        >
          ${o("bookmark")}
        </button>
      </div>
      <h3><a href="${m(`lecture/${e.id}`)}">${n(e.title)}</a></h3>
      <p>${n(e.description)}</p>
      <div class="card-bottom">
        <span>${o("clock")}${K(e.minutes)}</span
        ><a href="${m(`quiz/${e.id}`)}" class="quiz-link">${o("bolt")}Быстрый квиз</a>
      </div>
    </div>
  </article>`}function Se(){let e=v.find(t=>!l.read.includes(t.id))||v[0];a("#main").innerHTML=i`<section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <span class="hero-pill">${o("check")}По твоим лекциям. Без регистрации.</span>
        <h1>
          ${$==="os"?"\u0420\u0430\u0437\u0431\u0435\u0440\u0438\u0441\u044C \u0432 \u041E\u0421.":"\u041F\u043E\u0439\u043C\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443."}<br /><span
            >Сдай с уверенностью.</span
          >
        </h1>
        <p class="hero-description">
          ${$==="os"?"\u041F\u0440\u043E\u0446\u0435\u0441\u0441\u044B, \u043F\u0430\u043C\u044F\u0442\u044C, Windows \u0438 Linux:":"\u0412\u0441\u0451 \u0434\u043B\u044F \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0430 \u043F\u043E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043C\u0435\u0442\u043E\u0434\u0430\u043C \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445:"}<br
            class="desktop-break"
          />
          ${$==="os"?"\u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u043B\u0435\u043A\u0446\u0438\u0438, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435.":"\u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u044F, \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435."}
        </p>
        <div class="hero-actions">
          ${g("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0443",`#lecture/${e.id}`,"light","book")}${g("\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0435\u0431\u044F","#quiz","ghost","bolt")}
        </div>
        <div class="hero-benefits">
          <span>${o("check")}Лекции простым языком</span
          ><span>${o("check")}Тесты с объяснениями</span
          ><span>${o("check")}В своём темпе</span>
        </div>
      </div>
      <span class="hero-scribble scribble-left">${$==="os"?">_":"x\u0304"}</span
      ><span class="hero-scribble scribble-right">${$==="os"?"{ }":"\u03C3\xB2"}</span>
    </section>
    <div class="container">
      <section class="materials-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Твоя база знаний</span>
            <h2>
              ${$==="os"?"\u041E\u0442 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u044F\u0434\u0440\u0430<br>\u0434\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0438":"\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u043E\u043D\u044F\u0442\u0438\u044F<br>\u0434\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0444\u043E\u0440\u043C\u0443\u043B\u044B"}
            </h2>
            <p>Выбирай тему, разбирайся в теории и сразу закрепляй.</p>
          </div>
          <a class="text-link" href="${m("lectures")}">Все материалы ${o("chevron")}</a>
        </div>
        <div class="filter-row" role="group" aria-label="Разделы лекций">
          ${["\u0412\u0441\u0435 \u0442\u0435\u043C\u044B",...L().categories].map((t,r)=>i`<button class="filter-chip ${r===0?"selected":""}" data-home-filter="${t}">${t}</button>`).join("")}
        </div>
        <div id="home-grid" class="lesson-grid">
          ${v.slice(0,6).map(Q).join("")}
        </div>
      </section>
      <section class="practice-banner">
        <div>
          <span class="banner-pill">${o("bolt")}5 вопросов · около 3 минут</span>
          <h2>Прочитал? Теперь<br />проверь, что запомнил.</h2>
          <p>Короткий квиз покажет, что уже получается,<br />а к чему стоит вернуться.</p>
          ${g("\u041F\u0440\u043E\u0439\u0442\u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437","#quiz/all","light","bolt")}
        </div>
        <div class="quiz-preview" aria-hidden="true">
          <div class="preview-top"><span>Проверим интуицию?</span><span>01 / 05</span></div>
          <h3>
            ${$==="os"?"\u0427\u0442\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442<br>\u043F\u0440\u0438 \u0432\u044B\u0442\u0435\u0441\u043D\u0435\u043D\u0438\u0438<br>\u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0430?":"\u0427\u0442\u043E \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442<br>\u0441\u0440\u0435\u0434\u043D\u0435\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435<br>\u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435?"}
          </h3>
          <div class="preview-option">
            ${$==="os"?"\u041F\u0440\u043E\u0446\u0435\u0441\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442\u0441\u044F":"\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0430"}
          </div>
          <div class="preview-option correct">
            ${o("check")}${$==="os"?"\u041F\u0440\u043E\u0446\u0435\u0441\u0441 \u0443\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440":"\u0420\u0430\u0437\u0431\u0440\u043E\u0441 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E"}
          </div>
          <div class="preview-explanation">
            ${$==="os"?"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B.":"\u0412\u0435\u0440\u043D\u043E! \u0427\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u03C3, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0440\u0430\u0437\u0431\u0440\u043E\u0441."}
          </div>
          <div class="preview-dots"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </section>
      <section class="how-section">
        <h2>Подготовка, которая<br />складывается в результат</h2>
        <div class="how-grid">
          <article>
            <span class="how-icon mint">${o("book")}</span>
            <h3>Разберись в теме</h3>
            <p>
              ${$==="os"?"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u041E\u0421, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u043F\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C \u043B\u0435\u043A\u0446\u0438\u0439.":"\u041E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u044F, \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u044B. \u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442 \u0432\u0441\u0435\u0433\u0434\u0430 \u0440\u044F\u0434\u043E\u043C."}
            </p>
          </article>
          <article>
            <span class="how-icon purple">${o("cards")}</span>
            <h3>Запомни главное</h3>
            <p>Повторяй определения по карточкам и отмечай то, что уже знаешь.</p>
          </article>
          <article>
            <span class="how-icon peach">${o("bolt")}</span>
            <h3>Закрепи практикой</h3>
            <p>Проходи короткие квизы или пробный экзамен с разбором ответов.</p>
          </article>
        </div>
      </section>
    </div>`,document.querySelectorAll("[data-home-filter]").forEach(t=>t.onclick=()=>{document.querySelectorAll("[data-home-filter]").forEach(r=>r.classList.toggle("selected",r===t)),a("#home-grid").innerHTML=v.filter(r=>t.dataset.homeFilter==="\u0412\u0441\u0435 \u0442\u0435\u043C\u044B"||r.category===t.dataset.homeFilter).slice(0,6).map(Q).join("")})}function qe(e=""){a("#main").innerHTML=i`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">${n(L().title)}</span>
      <h1>Материалы к экзамену</h1>
      <p>
        ${$==="os"?"\u041B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442 \u043E\u0441\u043D\u043E\u0432 \u041E\u0421 \u0434\u043E \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0435\u0432 Bash: \u0442\u0435\u043E\u0440\u0438\u044F, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B.":"\u0412\u0441\u0435 \u0442\u0435\u043C\u044B \u0438\u0437 \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430: \u0442\u0435\u043E\u0440\u0438\u044F, \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044F."}
      </p>
    </div>
    <div class="catalog-toolbar">
      <div class="search-field">
        ${o("search")}<input
          id="catalog-search"
          type="search"
          value="${n(e)}"
          placeholder="Поиск по темам и определениям"
          aria-label="Поиск по лекциям"
        />
      </div>
      <label class="saved-filter"
        ><input type="checkbox" id="saved-only" />${o("bookmark")}Сохранённые</label
      >
    </div>
    <div class="filter-row" role="group" aria-label="Разделы">
      <button class="filter-chip selected" data-filter="all">Все темы</button>${L().categories.map(s=>i`<button class="filter-chip" data-filter="${s}">${s}</button>`).join("")}
    </div>
    <p id="search-count" class="result-count" aria-live="polite"></p>
    <div id="catalog-grid" class="lesson-grid"></div>
  </div>`;let t="all",r=()=>{let s=a("#catalog-search").value.toLocaleLowerCase("ru").trim(),c=a("#saved-only").checked,d=v.filter(p=>(t==="all"||p.category===t)&&(!c||l.saved.includes(p.id))&&(!s||JSON.stringify(p).toLocaleLowerCase("ru").includes(s)));a("#search-count").textContent=`${d.length} ${D(d.length,["\u0442\u0435\u043C\u0430","\u0442\u0435\u043C\u044B","\u0442\u0435\u043C"])}`,a("#catalog-grid").innerHTML=d.length?d.map(Q).join(""):i`<div class="empty-state">
          ${o("search")}
          <h2>Ничего не нашлось</h2>
          <p>Попробуй другое слово или выбери все темы.</p>
          <button class="button primary" id="clear-search">Сбросить фильтры</button>
        </div>`,a("#clear-search")&&(a("#clear-search").onclick=()=>{a("#catalog-search").value="",a("#saved-only").checked=!1,t="all",document.querySelectorAll("[data-filter]").forEach(p=>p.classList.toggle("selected",p.dataset.filter==="all")),r()})};a("#catalog-search").oninput=r,a("#saved-only").onchange=r,document.querySelectorAll("[data-filter]").forEach(s=>s.onclick=()=>{t=s.dataset.filter,document.querySelectorAll("[data-filter]").forEach(c=>c.classList.toggle("selected",c===s)),r()}),r()}function E(){a("#main").innerHTML=i`<div class="container empty-state page">
    <h1>Кажется, эта тема потерялась</h1>
    <p>Все доступные лекции находятся в материалах курса.</p>
    ${g("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B","#lectures")}
  </div>`}function ze(e){let t=k(e);if(!t)return E();let r=v.indexOf(t),s=l.read.includes(e);a("#main").innerHTML=i`<div class="container page">
    <div class="breadcrumbs">
      <a href="${m("lectures")}">Все материалы</a>${o("chevron")}<span
        >${n(t.category)}</span
      >
    </div>
    <div class="reading-layout">
      <aside class="reading-sidebar">
        <span class="eyebrow">В этой лекции</span>
        <nav aria-label="Содержание лекции">
          ${t.sections.map((c,d)=>i`<a href="${m(`section-${d}`)}" data-section="${d}" class="${d===0?"current":""}">${n(c.heading)}</a>`).join("")}
        </nav>
        <div class="sidebar-quiz">
          ${o("bolt")}
          <h3>Закрепим?</h3>
          <p>${G(Math.min(5,t.questions.length))} по этой теме</p>
          ${g("\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0432\u0438\u0437",`#quiz/${t.id}`,"primary")}
        </div>
      </aside>
      <article class="lecture-article">
        <div class="lecture-category ${t.color}">${o(t.icon)}${n(t.category)}</div>
        <h1>${n(t.title)}</h1>
        <p class="lecture-lead">${n(t.description)}</p>
        <div class="reading-meta">
          <span>${o("clock")}${K(t.minutes)} на чтение</span
          ><span>${o("image")}${ee(t)}</span
          ><button
            class="inline-save ${l.saved.includes(e)?"is-saved":""}"
            data-save="${e}"
            aria-pressed="${l.saved.includes(e)}"
          >
            ${o("bookmark")}Сохранить
          </button>
        </div>
        <div class="article-divider"></div>
        ${t.sections.map((c,d)=>i`<section class="article-section" id="section-${d}">
                <h2>${n(c.heading)}</h2>
                ${(c.paragraphs||[]).map(p=>i`<p>${n(p)}</p>`).join("")}${c.formula?i`<div class="formula-box">
                        <span>Формула</span>
                        <div>${n(c.formula)}</div>
                      </div>`:""}${c.code?i`<pre class="code-block"><code>${n(c.code)}</code></pre>`:""}${c.example?i`<div class="example-box">
                        <span>${o("chart")}Разберём на примере</span>
                        <p>${n(c.example)}</p>
                      </div>`:""}
              </section>`).join("")}${t.terms?.length?i`<section class="article-section">
                <h2>Запомни главное</h2>
                <dl class="terms-list">
                  ${t.terms.map(c=>i`<div>
                          <dt>${n(c.term)}</dt>
                          <dd>${n(c.definition)}</dd>
                        </div>`).join("")}
                </dl>
                <a class="text-link" href="${m(`flashcards/${e}`)}"
                  >${o("cards")}Повторить на карточках</a
                >
              </section>`:""}${t.notes?.length?i`<div class="source-note">
                <h3>Уточнения к конспекту</h3>
                ${t.notes.map(c=>i`<p>${n(c)}</p>`).join("")}
              </div>`:""}${$==="os"?i`<section class="article-section source-section">
                <h2>Материал лекции</h2>
                <p>
                  ${n(t.original)} · ${t.slideCount} слайдов. Здесь основные темы изложены для
                  повторения перед экзаменом.
                </p>
                <div class="course-resource-links">
                  ${g("\u0412\u0441\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043A\u0443\u0440\u0441\u0430","#sources","secondary","book")}${t.id==="os-processes"?g("\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F","#scheduling","primary","cpu"):""}${g("\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u0430\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u0438","#practice","secondary","cards")}
                </div>
              </section>`:i`<section class="article-section source-section">
                <h2>Оригинальный конспект</h2>
                <p>
                  Сверь объяснение с записью преподавателя. Фотографии можно увеличить и повернуть.
                </p>
                <div class="source-thumbnails">
                  ${t.pages.map(c=>i`<button data-source="${c}" class="source-thumb"><img src="${de(c)}" loading="lazy" alt="Страница ${c} рукописного конспекта" /><span>Страница ${c}${o("zoom")}</span></button>`).join("")}
                </div>
              </section>`}
        <div class="lecture-complete">
          <div>
            ${o("check")}
            <h3>Ещё одна тема стала понятнее</h3>
            <p>Отметь лекцию и проверь себя на практике.</p>
          </div>
          <button class="button ${s?"secondary":"primary"}" id="mark-read">
            ${o("check")}${s?"\u0422\u0435\u043C\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0438\u0437\u0443\u0447\u0435\u043D\u043D\u043E\u0439"}</button
          >${g("\u041F\u0440\u043E\u0439\u0442\u0438 \u043A\u0432\u0438\u0437",`#quiz/${e}`,"secondary","bolt")}
        </div>
        <div class="lecture-pagination">
          ${r>0?i`<a href="${m(`lecture/${v[r-1].id}`)}"
                  >${o("back")}<span
                    >Предыдущая тема<strong>${n(v[r-1].title)}</strong></span
                  ></a
                >`:"<span></span>"}${r<v.length-1?i`<a href="${m(`lecture/${v[r+1].id}`)}"
                  ><span>Следующая тема<strong>${n(v[r+1].title)}</strong></span
                  >${o("chevron")}</a
                >`:""}
        </div>
      </article>
    </div>
  </div>`,document.querySelectorAll("[data-section]").forEach(c=>c.onclick=d=>{d.preventDefault(),a(`#section-${c.dataset.section}`).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),document.querySelectorAll("[data-section]").forEach(p=>p.classList.toggle("current",p===c))}),a("#mark-read").onclick=()=>{l.read=l.read.includes(e)?l.read.filter(d=>d!==e):[...l.read,e],C();let c=a("#mark-read");c.innerHTML=o("check")+(l.read.includes(e)?"\u0422\u0435\u043C\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0438\u0437\u0443\u0447\u0435\u043D\u043D\u043E\u0439"),c.className=`button ${l.read.includes(e)?"secondary":"primary"}`,j(l.read.includes(e)?"\u0422\u0435\u043C\u0430 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u0430. \u041E\u0442\u043B\u0438\u0447\u043D\u044B\u0439 \u0448\u0430\u0433 \u043A \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0443!":"\u041E\u0442\u043C\u0435\u0442\u043A\u0430 \u0441\u043D\u044F\u0442\u0430")}}var h=null,re=null;function Ce(){a("#main").innerHTML=i`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Маленькая практика — большой результат</span>
      <h1>Проверь, что запомнил</h1>
      <p>Выбери быстрый квиз по теме или устрой себе репетицию экзамена.</p>
    </div>
    <div class="quiz-modes">
      <article class="mode-card purple">
        <span class="mode-icon">${o("bolt")}</span>
        <div>
          <span>Быстрое повторение</span>
          <h2>Пять вопросов.<br />Три минуты для себя.</h2>
          <p>Случайные вопросы по всему курсу.<br />Разбор сразу после каждого ответа.</p>
          ${g("\u041D\u0430\u0447\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437","#quiz/all","primary","bolt")}
        </div>
        <span class="mode-watermark">5</span>
      </article>
      <article class="mode-card dark">
        <span class="mode-icon">${o("trophy")}</span>
        <div>
          <span>Пробный экзамен</span>
          <h2>Готов к экзамену?<br />Давай проверим.</h2>
          <p>20 вопросов, 15 минут.<br />Все ответы и объяснения — в конце.</p>
          ${g("\u041F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D","#exam","lime","trophy")}
        </div>
      </article>
    </div>
    <div class="section-heading compact">
      <div>
        <h2>Или закрепи конкретную тему</h2>
        <p>В каждом квизе до 5 вопросов из выбранной лекции.</p>
      </div>
    </div>
    <div class="topic-quiz-grid">
      ${v.map(e=>i`<a class="topic-quiz" href="${m(`quiz/${e.id}`)}"
              ><span class="topic-icon ${e.color}">${o(e.icon)}</span>
              <div>
                <h3>${n(e.title)}</h3>
                <span
                  >${G(Math.min(5,e.questions.length))} ·
                  ${P(e.id)?`\u043B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ${P(e.id)}%`:"\u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D"}</span
                >
              </div>
              ${o("chevron")}</a
            >`).join("")}
    </div>
  </div>`}function se(e="all",t=!1){if(e!=="all"&&!k(e))return E();clearInterval(re);let r=e==="all"?J:J.filter(s=>s.lecture===e);h={topic:e,exam:t,questions:Me(r).slice(0,t?20:5),index:0,answers:[],selected:null,revealed:!1,deadline:Date.now()+900*1e3,started:Date.now()},te(),t&&(re=setInterval(()=>{if(!h||!h.exam)return;let s=Math.max(0,Math.ceil((h.deadline-Date.now())/1e3));a("#exam-timer")&&(a("#exam-timer").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),s===0&&Ie(!0)},1e3))}function te(){let e=h.questions[h.index],t=h.questions.length,r=h.revealed&&!h.exam;a("#main").innerHTML=i`<div class="quiz-page">
    <div class="quiz-top">
      <a href="${m("quiz")}" class="quiz-close" aria-label="Выйти из квиза"
        >${o("close")}</a
      ><span
        >${h.exam?"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D":h.topic==="all"?"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443":n(k(h.topic).title)}</span
      >${h.exam?i`<span class="timer">${o("clock")}<b id="exam-timer">${Math.floor(Math.max(0,h.deadline-Date.now())/6e4)}:${String(Math.floor(Math.max(0,h.deadline-Date.now())/1e3)%60).padStart(2,"0")}</b></span>`:i`<span>${h.index+1} / ${t}</span>`}
    </div>
    <div class="quiz-progress"><span style="width:${h.index/t*100}%"></span></div>
    <div class="question-card">
      <span class="question-kicker"
        >${h.exam?`\u0412\u043E\u043F\u0440\u043E\u0441 ${h.index+1} \u0438\u0437 ${t}`:n(k(e.lecture).category)}</span
      >
      <h1>${n(e.prompt)}</h1>
      <div class="answer-options" role="group" aria-label="Варианты ответа">
        ${e.options.map((s,c)=>i`<button class="answer-option ${h.selected===c?"chosen":""} ${r&&c===e.correct?"correct":""} ${r&&h.selected===c&&c!==e.correct?"incorrect":""}" data-answer="${c}" ${r?"disabled":""}><span class="answer-letter">${r&&c===e.correct?o("check"):["\u0410","\u0411","\u0412","\u0413"][c]}</span><span>${n(s)}</span>${h.selected===c&&!r?'<span class="selection-dot"></span>':""}</button>`).join("")}
      </div>
      ${r?i`<div
              class="answer-feedback ${h.selected===e.correct?"success":"try-again"}"
              role="status"
            >
              <strong
                >${o(h.selected===e.correct?"check":"book")}${h.selected===e.correct?"\u0412\u0441\u0451 \u0432\u0435\u0440\u043D\u043E!":"\u0420\u0430\u0437\u0431\u0435\u0440\u0451\u043C\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435"}</strong
              >
              <p>${n(e.explanation)}</p>
              <a href="${m(`lecture/${e.lecture}`)}">Вернуться к материалу</a>
            </div>`:""}
      <div class="question-bottom">
        <span
          >${h.exam?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0420\u0430\u0437\u0431\u043E\u0440 \u0431\u0443\u0434\u0435\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435.":r?"\u0415\u0449\u0451 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u2014 \u0438 \u0442\u0435\u043C\u0430 \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u0441\u044F.":"\u041E\u0448\u0438\u0431\u0430\u0442\u044C\u0441\u044F \u0437\u0434\u0435\u0441\u044C \u2014 \u0447\u0430\u0441\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0438."}</span
        ><button class="button primary" id="quiz-next" ${h.selected===null?"disabled":""}>
          ${r||h.exam?h.index===t-1?"\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0432\u043E\u043F\u0440\u043E\u0441":"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442"}
        </button>
      </div>
    </div>
    <p class="quiz-footnote">
      ${o("book")}Все вопросы составлены по материалам твоего конспекта
    </p>
  </div>`,document.querySelectorAll("[data-answer]").forEach(s=>s.onclick=()=>{h.selected=Number(s.dataset.answer),te()}),a("#quiz-next").onclick=()=>{if(h.selected!==null){if(!h.exam&&!h.revealed){h.revealed=!0,h.answers[h.index]=h.selected,te();return}h.answers[h.index]=h.selected,h.index+1>=t?Ie():(h.index++,h.selected=null,h.revealed=!1,te(),window.scrollTo(0,0))}}}function Ie(e=!1){if(clearInterval(re),!h)return;let t=h;h=null;let r=t.questions.filter((d,p)=>d.correct===t.answers[p]).length,s=Math.round(r/t.questions.length*100);l.attempts.push({topic:t.topic,exam:t.exam,score:r,total:t.questions.length,date:new Date().toISOString(),duration:Math.round((Date.now()-t.started)/1e3)}),l.attempts=l.attempts.slice(-100),C(),a("#main").innerHTML=i`<div class="container result-page">
    <div class="result-hero">
      <div class="result-icon">${o(s>=80?"trophy":"chart")}</div>
      <span class="eyebrow"
        >${e?"\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E":t.exam?"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D":"\u041A\u0432\u0438\u0437 \u043F\u0440\u043E\u0439\u0434\u0435\u043D"}</span
      >
      <h1>
        ${s>=80?"\u0425\u043E\u0440\u043E\u0448\u043E \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442\u0441\u044F!":s>=50?"\u0417\u043D\u0430\u043D\u0438\u044F \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442\u0441\u044F.":"\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u043E\u043D\u044F\u0442\u043D\u043E, \u0447\u0442\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C."}
      </h1>
      <p>
        ${s>=80?"\u0422\u044B \u0443\u0432\u0435\u0440\u0435\u043D\u043D\u043E \u0440\u0430\u0437\u0431\u0438\u0440\u0430\u0435\u0448\u044C\u0441\u044F \u0432 \u0442\u0435\u043C\u0435. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0439 \u0432 \u0442\u043E\u043C \u0436\u0435 \u0434\u0443\u0445\u0435.":"\u0420\u0430\u0437\u0431\u0435\u0440\u0438 \u043E\u0442\u0432\u0435\u0442\u044B \u043D\u0438\u0436\u0435 \u0438 \u0432\u0435\u0440\u043D\u0438\u0441\u044C \u043A \u0442\u0435\u043C\u0430\u043C, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043F\u043E\u043A\u0430 \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u043E\u043F\u0440\u043E\u0441\u044B."}
      </p>
      <div class="result-score">
        <strong>${r}<span> / ${t.questions.length}</span></strong
        ><span>${s}% правильных ответов</span>
      </div>
      <div class="result-actions">
        ${g("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437",t.exam?"#exam":`#quiz/${t.topic}`,"primary","rotate")}${g("\u041A \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C","#lectures","secondary","book")}
      </div>
    </div>
    <div class="section-heading compact"><h2>Разбор ответов</h2></div>
    <div class="answer-review">
      ${t.questions.map((d,p)=>i`<article class="review-item">
              <span class="review-mark ${d.correct===t.answers[p]?"success":"wrong"}"
                >${o(d.correct===t.answers[p]?"check":"close")}</span
              >
              <div>
                <span class="eyebrow">Вопрос ${p+1}</span>
                <h3>${n(d.prompt)}</h3>
                <p>
                  Твой ответ:
                  <strong
                    >${t.answers[p]===void 0?"\u041D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430":n(d.options[t.answers[p]])}</strong
                  >
                </p>
                ${d.correct!==t.answers[p]?i`<p class="correct-text">Правильный ответ: ${n(d.options[d.correct])}</p>`:""}
                <p>${n(d.explanation)}</p>
                <a class="text-link" href="${m(`lecture/${d.lecture}`)}"
                  >${n(k(d.lecture).title)} ${o("chevron")}</a
                >
              </div>
            </article>`).join("")}
    </div>
  </div>`;let c=a(".result-actions a");c.onclick=d=>{d.preventDefault(),se(t.topic,t.exam),window.scrollTo(0,0)},window.scrollTo(0,0)}function He(){clearInterval(re),h=null}var b=null;function Te(e="all"){if(e!=="all"&&!k(e))return E();b={cards:v.filter(r=>e==="all"||r.id===e).flatMap(r=>r.terms.map((s,c)=>({...s,id:`${r.id}:${c}`,lecture:r.id}))),index:0,flipped:!1},a("#main").innerHTML=i`<div class="container page flash-page">
    <div class="page-heading">
      <span class="eyebrow">Вспомни, прежде чем подсмотреть</span>
      <h1>Главное — на карточках</h1>
      <p>Прочитай термин, вспомни определение и переверни карточку.</p>
    </div>
    <label class="select-label"
      >Тема<select id="flash-topic">
        <option value="all">Все темы</option>
        ${v.map(r=>i`<option value="${r.id}" ${e===r.id?"selected":""}>${n(r.title)}</option>`).join("")}
      </select></label
    >
    <div id="flash-content"></div>
  </div>`,a("#flash-topic").onchange=r=>location.hash=m(`flashcards/${r.target.value}`),V()}function V(){if(!b.cards.length){a("#flash-content").innerHTML="<p>\u0412 \u044D\u0442\u043E\u0439 \u0442\u0435\u043C\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A.</p>";return}if(b.index>=b.cards.length){a("#flash-content").innerHTML=i`<div class="flash-done">
      ${o("trophy")}
      <h2>Все карточки просмотрены</h2>
      <p>
        Отмечено знакомых: ${b.cards.filter(t=>l.known.includes(t.id)).length} из
        ${b.cards.length}.
      </p>
      <button class="button primary" id="flash-restart">Повторить ещё раз</button>
    </div>`,a("#flash-restart").onclick=()=>{b.index=0,b.flipped=!1,V()};return}let e=b.cards[b.index];a("#flash-content").innerHTML=i`<div class="flash-meta">
      <span>${n(k(e.lecture).title)}</span
      ><strong>${b.index+1} / ${b.cards.length}</strong>
    </div>
    <div class="quiz-progress">
      <span style="width:${b.index/b.cards.length*100}%"></span>
    </div>
    <button
      class="flash-card ${b.flipped?"flipped":""}"
      id="flip-card"
      aria-label="${b.flipped?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u0440\u043C\u0438\u043D":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435"}"
    >
      <span class="flash-card-label"
        >${b.flipped?"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435":"\u0427\u0442\u043E \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u044D\u0442\u043E\u0442 \u0442\u0435\u0440\u043C\u0438\u043D?"}</span
      ><strong>${n(b.flipped?e.definition:e.term)}</strong
      ><span class="flash-hint"
        >${o("rotate")}${b.flipped?"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0442\u0435\u0440\u043C\u0438\u043D\u0443":"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043E\u0442\u0432\u0435\u0442"}</span
      >
    </button>
    <div class="flash-actions">
      ${b.flipped?i`<button class="button secondary" id="flash-again">Ещё повторю</button><button class="button primary" id="flash-known">${o("check")}Это я знаю</button>`:i`<button class="button primary" id="flash-reveal">Показать определение</button>`}
    </div>
    <p class="muted centered">
      ${o("cards")}Знакомых карточек:
      ${b.cards.filter(t=>l.known.includes(t.id)).length} из ${b.cards.length}
    </p>`,a("#flip-card").onclick=()=>{b.flipped=!b.flipped,V()},a("#flash-reveal")&&(a("#flash-reveal").onclick=()=>{b.flipped=!0,V()}),a("#flash-known")&&(a("#flash-known").onclick=()=>{l.known.includes(e.id)||l.known.push(e.id),C(),b.index++,b.flipped=!1,V()}),a("#flash-again")&&(a("#flash-again").onclick=()=>{l.known=l.known.filter(t=>t!==e.id),C(),b.index++,b.flipped=!1,V()})}function je(){a("#main").innerHTML=i`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">${n(L().title)}</span>
      <h1>Всё для подготовки</h1>
      <p>Конспекты лекций, вопросы рубежной аттестации и самостоятельная работа.</p>
    </div>
    <div class="resource-grid">
      ${w.sourceDocuments.map(e=>i`<article class="resource-card">
              <span class="how-icon ${e.route==="scheduling"?"mint":"purple"}"
                >${o(e.route==="scheduling"?"cpu":"book")}</span
              >
              <h2>${n(e.title)}</h2>
              <p>${n(e.description)}</p>
              ${g("\u041E\u0442\u043A\u0440\u044B\u0442\u044C",`#${e.route}`,"secondary","chevron")}
            </article>`).join("")}
    </div>
    <div class="section-heading compact">
      <div>
        <h2>Лекции по порядку</h2>
        <p>Учебное изложение основных тем из презентаций преподавателя.</p>
      </div>
    </div>
    <div class="course-source-list">
      ${v.map(e=>i`<article>
              <span class="source-number">${String(e.number).padStart(2,"0")}</span>
              <div>
                <h3><a href="${m(`lecture/${e.id}`)}">${n(e.title)}</a></h3>
                <p>${n(e.original)} · ${e.slideCount} слайдов</p>
              </div>
              <a
                class="text-link"
                href="${m(`lecture/${e.id}`)}"
                aria-label="Читать: ${n(e.title)}"
                >Читать ${o("chevron")}</a
              >
            </article>`).join("")}
    </div>
    <div class="source-note">
      <h3>Как пользоваться материалами</h3>
      <p>
        После каждой лекции пройди квиз и повтори определения на карточках. Для устной аттестации
        используй планы ответов: сначала вспомни тему самостоятельно, затем открой подсказку.
      </p>
    </div>
  </div>`}function Ee(){if($==="os")return je();a("#main").innerHTML=i`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Из тетради — в понятную систему</span>
      <h1>Твой оригинальный конспект</h1>
      <p>
        Все 23 фотографии, на которых основаны материалы и вопросы.<br />Открой страницу, увеличь
        запись или перейди к объяснению.
      </p>
    </div>
    <div class="notice">
      ${o("book")}
      <p>
        Фото сгруппированы по темам в лекциях. Нумерация здесь соответствует порядку имён исходных
        файлов, а не порядку занятий.
      </p>
    </div>
    <div class="source-grid">
      ${w.sources.map(e=>{let t=v.filter(r=>r.pages.includes(e.page));return i`<article class="source-card">
            <button class="source-photo" data-source="${e.page}">
              <img src="${e.file}" alt="Страница ${e.page} рукописных лекций" loading="lazy" /><span
                >${o("zoom")}Открыть фото</span
              >
            </button>
            <div>
              <h2>Страница ${e.page}</h2>
              ${t.map(r=>i`<a href="${m(`lecture/${r.id}`)}">${n(r.title)}${o("chevron")}</a>`).join("")}
            </div>
          </article>`}).join("")}
    </div>
  </div>`}function Ae(){let e=v.reduce((r,s)=>r+s.terms.length,0),t=l.attempts.length?Math.round(l.attempts.reduce((r,s)=>r+s.score/s.total*100,0)/l.attempts.length):0;a("#main").innerHTML=i`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">Каждый шаг считается</span>
      <h1>Твоя подготовка в цифрах</h1>
      <p>Прогресс сохраняется в этом браузере на этом устройстве.</p>
    </div>
    <div class="progress-stats">
      <article>
        <span>${o("book")}Изучено тем</span
        ><strong>${l.read.length}<small> / ${v.length}</small></strong>
        <div class="quiz-progress">
          <span style="width:${l.read.length/v.length*100}%"></span>
        </div>
      </article>
      <article>
        <span>${o("bolt")}Пройдено тестов</span><strong>${l.attempts.length}</strong>
        <p>Средний результат: ${t}%</p>
      </article>
      <article>
        <span>${o("cards")}Знакомых карточек</span
        ><strong>${l.known.length}<small> / ${e}</small></strong>
        <p>Повторение превращается в знание</p>
      </article>
    </div>
    <div class="section-heading compact">
      <h2>Темы курса</h2>
      ${g("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0443",`#lecture/${(v.find(r=>!l.read.includes(r.id))||v[0]).id}`,"primary","book")}
    </div>
    <div class="progress-topics">
      ${v.map(r=>i`<div><span class="progress-check ${l.read.includes(r.id)?"done":""}">${l.read.includes(r.id)?o("check"):o(r.icon)}</span><a href="${m(`lecture/${r.id}`)}">${n(r.title)}</a><span>${l.read.includes(r.id)?"\u0418\u0437\u0443\u0447\u0435\u043D\u043E":"\u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C"}</span><a class="text-link" href="${m(`quiz/${r.id}`)}">${P(r.id)?`${P(r.id)}% \u0432 \u043A\u0432\u0438\u0437\u0435`:"\u041F\u0440\u043E\u0439\u0442\u0438 \u043A\u0432\u0438\u0437"}</a></div>`).join("")}
    </div>
    <div class="section-heading compact"><h2>Последние результаты</h2></div>
    ${l.attempts.length?i`<div class="attempts">
            ${[...l.attempts].reverse().slice(0,10).map(r=>i`<div>
                    <span class="topic-icon ${r.exam?"mint":"purple"}"
                      >${o(r.exam?"trophy":"bolt")}</span
                    >
                    <div>
                      <strong
                        >${r.exam?"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D":r.topic==="all"?"\u041A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443":n(k(r.topic)?.title||r.topic)}</strong
                      ><span
                        >${new Date(r.date).toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}</span
                      >
                    </div>
                    <b>${r.score} / ${r.total}</b
                    ><span>${Math.round(r.score/r.total*100)}%</span>
                  </div>`).join("")}
          </div>`:i`<div class="empty-state">
            <h3>Первый квиз ещё впереди</h3>
            <p>Начни с пяти вопросов — это займёт всего несколько минут.</p>
            ${g("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u043A\u0432\u0438\u0437","#quiz/all","primary","bolt")}
          </div>`}
  </div>`}function Fe(){l.reviewed=Array.isArray(l.reviewed)?l.reviewed:[],a("#main").innerHTML=i`<div class="container page practice-page">
    <div class="page-heading">
      <span class="eyebrow">От теории к ответу на экзамене</span>
      <h1>Аттестация и практика</h1>
      <p>30 вопросов к первой рубежной аттестации и задания для самостоятельной работы.</p>
    </div>
    <div class="notice">
      ${o("cards")}
      <p>
        Сформулируй ответ своими словами. Открой план, проверь ключевые понятия и отметь тему,
        которую уже можешь объяснить.
      </p>
    </div>
    <div class="practice-actions">
      ${g("\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F","#scheduling","primary","cpu")}${g("\u041A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443","#quiz/all","secondary","bolt")}
    </div>
    <div class="section-heading compact">
      <h2>Вопросы к аттестации</h2>
      <span id="assessment-count" class="muted" aria-live="polite"></span>
    </div>
    <div class="assessment-list">
      ${w.assessment.map(t=>i`<details class="assessment-item">
              <summary>
                <span class="source-number">${String(t.number).padStart(2,"0")}</span
                ><span>${n(t.title)}</span>${o("chevron")}
              </summary>
              <div class="assessment-answer">
                <span class="eyebrow">План ответа</span>
                <p>${n(t.answer)}</p>
                <a class="text-link" href="${m(`lecture/${t.lecture}`)}"
                  >Повторить лекцию ${o("chevron")}</a
                ><label class="assessment-check"
                  ><input
                    type="checkbox"
                    data-reviewed="${t.number}"
                    ${l.reviewed.includes(t.number)?"checked":""}
                  />Могу объяснить самостоятельно</label
                >
              </div>
            </details>`).join("")}
    </div>
    <section class="homework-section">
      <div class="page-heading">
        <span class="eyebrow">Самостоятельная работа · до 10 баллов</span>
        <h2>Исследуй свою ОС</h2>
        <p>Выбери Windows или Linux, выполни задания на своём компьютере и подготовь отчёт.</p>
      </div>
      <div class="homework-grid">
        ${w.homework.map((t,r)=>i`<article class="homework-card">
                <div class="homework-top">
                  <span>Задание ${r+1}</span
                  ><b>${t.points} ${D(t.points,["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"])}</b>
                </div>
                <h3>${n(t.title)}</h3>
                <ol>
                  ${t.items.map(s=>i`<li>${n(s)}</li>`).join("")}
                </ol>
              </article>`).join("")}
      </div>
      <div class="notice">
        ${o("terminal")}
        <p>
          Для команд и сценария повтори лекции по CMD/PowerShell или Bash. При сравнении замеров
          сохраняй одинаковые условия и объясняй наблюдения, а не только показывай снимки экрана.
        </p>
      </div>
      <div class="practice-actions">
        ${g("CMD \u0438 PowerShell","#lecture/os-powershell","secondary","terminal")}${g("\u041A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 Bash","#lecture/os-bash","secondary","terminal")}
      </div>
    </section>
  </div>`;let e=()=>a("#assessment-count").textContent=`\u041C\u043E\u0433\u0443 \u043E\u0431\u044A\u044F\u0441\u043D\u0438\u0442\u044C: ${l.reviewed.length} \u0438\u0437 ${w.assessment.length}`;document.querySelectorAll("[data-reviewed]").forEach(t=>t.onchange=()=>{let r=Number(t.dataset.reviewed);l.reviewed=t.checked?[...new Set([...l.reviewed,r])]:l.reviewed.filter(s=>s!==r),C(),e()}),e()}function Re(e,t,r=2){if(!["fcfs","sjf","srtf","rr","priority"].includes(t))throw Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C");if(!Number.isInteger(r)||r<1||r>6)throw Error("\u041A\u0432\u0430\u043D\u0442: \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E 6");if(!e.length||e.length>5)throw Error("\u041D\u0443\u0436\u043D\u043E \u043E\u0442 1 \u0434\u043E 5 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0432");let s=e.map((f,y)=>{if(!Number.isInteger(f.arrival)||f.arrival<0||f.arrival>15||!Number.isInteger(f.burst)||f.burst<1||f.burst>15||!Number.isInteger(f.priority)||f.priority<1||f.priority>5)throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0435\u043B\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435 0\u201315, \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C 1\u201315, \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 1\u20135.");return{...f,index:y,remaining:f.burst,first:null,finish:null}}),c=[],d=(f,y,x)=>{let M=c.at(-1);M&&M.id===f&&M.end===y?M.end=x:c.push({id:f,start:y,end:x})},p=0,u=0,S=(f,y)=>{f.first===null&&(f.first=p),d(f.id,p,p+y),p+=y,f.remaining-=y,f.remaining===0&&(f.finish=p,u++)};if(t==="rr"){let f=[...s].sort((M,W)=>M.arrival-W.arrival||M.index-W.index),y=[],x=()=>{for(;f.length&&f[0].arrival<=p;)y.push(f.shift())};for(;u<s.length;){if(x(),!y.length){let W=f[0].arrival;d(null,p,W),p=W,x()}let M=y.shift();S(M,Math.min(r,M.remaining)),x(),M.remaining&&y.push(M)}}else for(;u<s.length;){let f=s.filter(y=>y.remaining&&y.arrival<=p);if(!f.length){let y=Math.min(...s.filter(x=>x.remaining).map(x=>x.arrival));d(null,p,y),p=y;continue}f.sort((y,x)=>(t==="sjf"?y.burst-x.burst:t==="srtf"?y.remaining-x.remaining:t==="priority"?y.priority-x.priority:0)||y.arrival-x.arrival||y.index-x.index),S(f[0],t==="srtf"?1:f[0].remaining)}let T=s.map(f=>({id:f.id,arrival:f.arrival,burst:f.burst,first:f.first,finish:f.finish,turnaround:f.finish-f.arrival,waiting:f.finish-f.arrival-f.burst,response:f.first-f.arrival})),F=f=>T.reduce((y,x)=>y+x[f],0)/T.length;return{segments:c,results:T,total:p,averageWaiting:F("waiting"),averageTurnaround:F("turnaround"),averageResponse:F("response")}}function De(){a("#main").innerHTML=i`<div class="container page scheduling-page">
    <div class="breadcrumbs">
      <a href="${m("practice")}">Аттестация и практика</a>${o("chevron")}<span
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
            ${[{id:"A",arrival:0,burst:5,priority:2},{id:"B",arrival:1,burst:3,priority:1},{id:"C",arrival:2,burst:1,priority:3}].map((s,c)=>i`<tr>
                    <th scope="row"><span class="process-tag process-${c}">${s.id}</span></th>
                    ${["arrival","burst","priority"].map((d,p)=>i`<td><input aria-label="${["\u041F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435","\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C","\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442"][p]} процесса ${s.id}" data-process="${c}" data-field="${d}" type="number" min="${d==="arrival"?0:1}" max="${d==="priority"?5:15}" value="${s[d]}" required /></td>`).join("")}
                  </tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="schedule-submit">
        <button type="submit" class="button primary">${o("cpu")}Построить расписание</button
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
    ${g("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043B\u0435\u043A\u0446\u0438\u044E \u043E \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0430\u0445","#lecture/os-processes","secondary","book")}
  </div>`;let e={fcfs:"FCFS: \u0433\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443 \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F, \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F.",sjf:"SJF: \u043F\u0440\u0438 \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0435\u043D\u0438\u0438 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u0430 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0433\u043E\u0442\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430. \u041F\u0440\u0438\u0448\u0435\u0434\u0448\u0430\u044F \u043F\u043E\u0437\u0436\u0435 \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u0432\u044B\u0442\u0435\u0441\u043D\u044F\u0435\u0442 \u0443\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0443\u044E.",srtf:"SRTF: \u043A\u0430\u0436\u0434\u0443\u044E \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0433\u043E\u0442\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u0441 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u043C \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u043C\u0441\u044F \u0432\u0440\u0435\u043C\u0435\u043D\u0435\u043C. \u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0442\u0435\u0441\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0439.",rr:"Round Robin: \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0432\u0430\u043D\u0442\u0430, \u0437\u0430\u0442\u0435\u043C \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u043A\u043E\u043D\u0435\u0446 \u043E\u0447\u0435\u0440\u0435\u0434\u0438.",priority:"\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442\u043D\u044B\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0431\u0435\u0437 \u0432\u044B\u0442\u0435\u0441\u043D\u0435\u043D\u0438\u044F: \u0438\u0437 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u0441 \u043D\u0430\u0438\u043C\u0435\u043D\u044C\u0448\u0438\u043C \u0447\u0438\u0441\u043B\u043E\u043C \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442\u0430. \u0420\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442\u0441\u044F \u0446\u0435\u043B\u0438\u043A\u043E\u043C."},t=a("#scheduler-form"),r=()=>{let s=a("#schedule-algorithm").value;if(a("#quantum-label").hidden=s!=="rr",!!t.reportValidity())try{let c=["A","B","C"].map((u,S)=>{let T={id:u};return document.querySelectorAll(`[data-process="${S}"]`).forEach(F=>T[F.dataset.field]=F.value===""?NaN:Number(F.value)),T}),d=Re(c,s,Number(a("#schedule-quantum").value));a("#schedule-error").textContent="";let p=u=>u.toLocaleString("ru-RU",{maximumFractionDigits:2});a("#schedule-output").innerHTML=i`<div class="section-heading compact">
          <h2>Диаграмма выполнения</h2>
        </div>
        <p class="schedule-description">${e[s]}</p>
        <div class="gantt-scroll">
          <div
            class="gantt"
            role="img"
            aria-label="${n(d.segments.map(u=>`${u.id||"\u041F\u0440\u043E\u0441\u0442\u043E\u0439"} \u0441 ${u.start} \u0434\u043E ${u.end}`).join("; "))}"
          >
            ${d.segments.map(u=>i`<div class="gantt-segment ${u.id?"process-"+["A","B","C"].indexOf(u.id):"process-idle"}" style="flex:${u.end-u.start}"><strong>${u.id||"\u2014"}</strong><span>${u.start}–${u.end}</span></div>`).join("")}
          </div>
        </div>
        <div class="schedule-metrics">
          <div><span>Среднее ожидание</span><strong>${p(d.averageWaiting)}</strong></div>
          <div><span>Средний оборот</span><strong>${p(d.averageTurnaround)}</strong></div>
          <div><span>Средний отклик</span><strong>${p(d.averageResponse)}</strong></div>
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
              ${d.results.map((u,S)=>i`<tr>
                      <th scope="row"><span class="process-tag process-${S}">${u.id}</span></th>
                      <td>${u.first}</td>
                      <td>${u.finish}</td>
                      <td>${u.turnaround}</td>
                      <td>${u.waiting}</td>
                      <td>${u.response}</td>
                    </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="formula-box">
          <span>Проверь расчёт</span>
          <div>
            Оборот = завершение − поступление<br />Ожидание = оборот − длительность<br />Отклик =
            первый запуск − поступление
          </div>
        </div>`}catch(c){a("#schedule-error").textContent=c.message}};t.onsubmit=s=>{s.preventDefault(),r()},a("#schedule-algorithm").onchange=r,a("#schedule-reset").onclick=()=>{t.reset(),r()},r()}function Ue(){let{facultyId:e,year:t}=z,r=N(z);a("#main").innerHTML=r.length?i`<div class="container page program-page">
        <div class="page-heading">
          <span class="eyebrow">${n(I[e].short)} · ${t} курс</span>
          <h1>Выбери предмет</h1>
          <p>Лекции, квизы и карточки для твоего факультета и курса.</p>
        </div>
        <div class="program-subjects">
          ${r.map(([s,c])=>i`<a class="program-subject" href="${Y(s)}">
                  <span class="program-subject-icon">${o(s==="os"?"cpu":"chart")}</span>
                  <h2>${n(c.title)}</h2>
                  <span class="text-link">Открыть материалы ${o("chevron")}</span>
                </a>`).join("")}
        </div>
      </div>`:i`<div class="container page program-page program-empty">
        <span class="program-empty-icon">${o("book")}</span>
        <span class="eyebrow">${n(I[e].short)} · ${t} курс</span>
        <h1>Материалы пока не добавлены</h1>
        <p>
          Для выбранных факультета и курса ещё нет предметов.<br />Выбери другой факультет или курс
          в блоке выше.
        </p>
        <a class="button primary" href="${R(U)}"
          >Открыть материалы ИПИТ · 2 курс ${o("chevron")}</a
        >
      </div>`}var ae=0;async function oe(){let e=++ae,t=me(location.hash),{page:r,id:s}=t;He(),a("#main").setAttribute("aria-busy","true");try{if(r==="program"){let c=le(t.query);ue(c),ce(!0),ne(),a("#footer").hidden=!1,document.body.classList.remove("quiz-active"),Ue(),document.title=`${I[c.facultyId].short} \xB7 ${c.year} \u043A\u0443\u0440\u0441 \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`,document.querySelector('meta[name="description"]').content="\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442, \u043A\u0443\u0440\u0441 \u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0434\u043B\u044F \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0438 \u043A \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0430\u043C \u0413\u0413\u041D\u0422\u0423."}else{let c=await fe(t.courseId);if(e!==ae)return;pe(t.courseId,c,$e(t.courseId),t.path),ce(!r),ne(),a("#footer").hidden=r==="exam"||r==="quiz"&&!!s,document.body.classList.toggle("quiz-active",a("#footer").hidden),r?r==="lectures"?qe(t.query.get("q")||""):r==="lecture"?ze(s):r==="quiz"&&!s?Ce():r==="quiz"?se(s):r==="exam"?se("all",!0):r==="flashcards"?Te(s||"all"):r==="sources"?Ee():r==="progress"?Ae():r==="practice"&&t.courseId==="os"?Fe():r==="scheduling"&&t.courseId==="os"?De():E():Se(),document.title=r==="lecture"&&k(s)?`${k(s).title} \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`:`${L().title} \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`,document.querySelector('meta[name="description"]').content=c.description}window.scrollTo(0,0),a("#source-dialog").open&&a("#source-dialog").close(),a("#main").focus({preventScroll:!0})}catch(c){if(e!==ae)return;console.error("Course rendering failed",c),a("#main").innerHTML=i`<div class="container empty-state page">
      <h1>Не удалось загрузить материалы</h1>
      <p>Проверь подключение и попробуй ещё раз.</p>
      <button class="button primary" id="reload-course">Повторить загрузку</button>
    </div>`,a("#reload-course").onclick=oe}finally{e===ae&&a("#main").removeAttribute("aria-busy")}}var H=1,B=0,A=!1;function Ne(e){H=Number(e),B=0,A=!1,_(),a("#source-dialog").showModal()}function _(){let e=w.sources.find(t=>t.page===H);a("#source-dialog").innerHTML=i`<div class="source-dialog-header">
      <div>
        <h2 id="source-title">Страница ${H} из ${w.sources.length}</h2>
        <p>${n(e.original)}</p>
      </div>
      <div class="source-tools">
        <button class="icon-button" id="source-rotate" aria-label="Повернуть фото">
          ${o("rotate")}</button
        ><button
          class="icon-button"
          id="source-zoom"
          aria-label="${A?"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C \u0444\u043E\u0442\u043E":"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0444\u043E\u0442\u043E"}"
          aria-pressed="${A}"
        >
          ${o("zoom")}</button
        ><button class="icon-button" id="source-close" aria-label="Закрыть фото">
          ${o("close")}
        </button>
      </div>
    </div>
    <div class="source-image-stage ${A?"zoomed":""}">
      <img
        src="${e.file}"
        alt="Оригинальная страница ${H} конспекта"
        style="transform:rotate(${B}deg)"
      />
    </div>
    <div class="source-dialog-bottom">
      <button class="button secondary" id="source-prev" ${H===1?"disabled":""}>
        ${o("back")}Предыдущая</button
      ><a href="${e.file}" download="Конспект-${H}.jpg" class="text-link"
        >Скачать фото</a
      ><button
        class="button secondary"
        id="source-next"
        ${H===w.sources.length?"disabled":""}
      >
        Следующая${o("chevron")}
      </button>
    </div>`,a("#source-close").onclick=()=>a("#source-dialog").close(),a("#source-rotate").onclick=()=>{B=(B+90)%360,_()},a("#source-zoom").onclick=()=>{A=!A,_()},a("#source-prev").onclick=()=>{H--,B=0,A=!1,_()},a("#source-next").onclick=()=>{H++,B=0,A=!1,_()}}function Oe(){document.addEventListener("click",e=>{if(e.target.closest(".skip-link")){e.preventDefault(),a("#main").focus({preventScroll:!0}),a("#main").scrollIntoView();return}let t=e.target.closest("[data-save]");if(t){let s=t.dataset.save;l.saved=l.saved.includes(s)?l.saved.filter(c=>c!==s):[...l.saved,s],C(),t.classList.toggle("is-saved",l.saved.includes(s)),t.setAttribute("aria-pressed",l.saved.includes(s)),j(l.saved.includes(s)?"\u041B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430":"\u041B\u0435\u043A\u0446\u0438\u044F \u0443\u0431\u0440\u0430\u043D\u0430 \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E")}let r=e.target.closest("[data-source]");r&&Ne(r.dataset.source)}),a("#source-dialog").addEventListener("click",e=>{e.target===a("#source-dialog")&&a("#source-dialog").close()})}Oe();window.addEventListener("hashchange",oe);oe();
