var i=(e,t=document)=>t.querySelector(e),c=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function a(e,...t){return e.reduce((r,s,n)=>r+s+(n<t.length?String(t[n]):""),"")}var w={informatics:{routePrefix:"informatics",icon:"cpu",facultyId:"ipit",year:1,title:"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u043A\u0430",short:"\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u043A\u0430",teacher:"\u0425\u0430\u0432\u0430 \u0421\u0435\u0439\u0442\u0445\u0430\u043C\u0437\u0430\u0442\u043E\u0432\u043D\u0430",manifest:"content/informatics/course.json",storage:"ggntu-informatics-progress-v1",categories:["\u041E\u0441\u043D\u043E\u0432\u044B \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u043A\u0438","\u0421\u0438\u0441\u0442\u0435\u043C\u044B \u0441\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F","\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430"]},statistics:{routePrefix:"",icon:"chart",facultyId:"ipit",year:2,title:"\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043C\u0435\u0442\u043E\u0434\u044B \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445",short:"\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",manifest:"content/statistics/course.json",storage:"statistica-progress-v1",categories:["\u041E\u0441\u043D\u043E\u0432\u044B","\u0410\u043D\u0430\u043B\u0438\u0437 \u0434\u0430\u043D\u043D\u044B\u0445","\u0421\u0432\u044F\u0437\u0438 \u0438 \u043C\u043E\u0434\u0435\u043B\u0438"]},os:{routePrefix:"os",icon:"cpu",facultyId:"ipit",year:2,title:"\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0441\u0440\u0435\u0434\u044B",short:"\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B",manifest:"content/operating-systems/course.json",storage:"ggntu-os-progress-v1",categories:["\u041E\u0441\u043D\u043E\u0432\u044B \u041E\u0421","\u0420\u0435\u0441\u0443\u0440\u0441\u044B \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430","Windows \u0438 Linux"]},mathematics:{routePrefix:"math",icon:"mean",facultyId:"ipit",year:1,title:"\u041C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0430",short:"\u041C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0430",teacher:"\u042D\u0441\u043C\u0438\u0440\u0430 \u0414\u043E\u043A\u0443\u0435\u0432\u043D\u0430",manifest:"content/mathematics/course.json",storage:"ggntu-math-progress-v1",categories:["\u041C\u0430\u0442\u0440\u0438\u0446\u044B \u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u0438","\u041B\u0438\u043D\u0435\u0439\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B","\u0412\u0435\u043A\u0442\u043E\u0440\u043D\u0430\u044F \u0430\u043B\u0433\u0435\u0431\u0440\u0430","\u0410\u043D\u0430\u043B\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F"]},mathematics2:{routePrefix:"math2",icon:"mean",facultyId:"ipit",year:2,title:"\u041C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0430",short:"\u041C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0430",teacher:"\u042D\u0441\u043C\u0438\u0440\u0430 \u0414\u043E\u043A\u0443\u0435\u0432\u043D\u0430",manifest:"content/mathematics-2/course.json",storage:"ggntu-math2-progress-v1",categories:["\u0423\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0430","\u0418\u043D\u0442\u0435\u0433\u0440\u0430\u043B\u044B","\u0423\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0430","\u0427\u0438\u0441\u043B\u043E\u0432\u044B\u0435 \u0440\u044F\u0434\u044B"]}};var z={ipit:{short:"\u0418\u041F\u0418\u0422",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u043F\u0440\u0438\u043A\u043B\u0430\u0434\u043D\u044B\u0445 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0439"},oil:{short:"\u041D\u0435\u0444\u0442\u044C \u0438 \u0433\u0430\u0437",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u043D\u0435\u0444\u0442\u0438 \u0438 \u0433\u0430\u0437\u0430"},economy:{short:"\u0426\u0438\u0444\u0440\u043E\u0432\u0430\u044F \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0430",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u0446\u0438\u0444\u0440\u043E\u0432\u043E\u0439 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0438 \u0438 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430"},architecture:{short:"\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0438 \u0434\u0438\u0437\u0430\u0439\u043D",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430, \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u044B \u0438 \u0434\u0438\u0437\u0430\u0439\u043D\u0430"},energy:{short:"\u042D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0430",title:"\u0418\u043D\u0441\u0442\u0438\u0442\u0443\u0442 \u044D\u043D\u0435\u0440\u0433\u0435\u0442\u0438\u043A\u0438"},spo:{short:"\u0424\u0421\u041F\u041E",title:"\u0424\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u044F"}},re=[1,2,3,4,5,6],R={facultyId:"ipit",year:2};function ie(e){let t=e.get("faculty"),r=Number(e.get("year"));return{facultyId:Object.hasOwn(z,t)?t:R.facultyId,year:re.includes(r)?r:R.year}}function A(e){return`#program?faculty=${encodeURIComponent(e.facultyId)}&year=${e.year}`}function P(e){return Object.entries(w).filter(([,t])=>t.facultyId===e.facultyId&&t.year===e.year)}function J(e){return"#"+w[e].routePrefix}var y="statistics",L={...R},U="",D,v=[],B=[],l,S=()=>w[y],M=e=>v.find(t=>t.id===e),O=e=>Math.max(0,...l.attempts.filter(t=>t.topic===e).map(t=>Math.round(t.score/t.total*100)));function oe(e,t,r,s){y=e,L={facultyId:w[e].facultyId,year:w[e].year},U=s,D=t,v=t.lectures,l=r,B=v.flatMap(n=>n.questions.map((p,d)=>({...p,id:`${n.id}:${d}`,lecture:n.id})))}function ne(e){y=null,L=e,U="program",D=null,v=[],B=[],l={read:[],saved:[],attempts:[],known:[]}}function f(e=""){if(e=e.replace(/^#/,""),e==="main"||e.startsWith("section-"))return"#"+e;if(!y)return A(L);let t=w[y].routePrefix;return"#"+(t?t+(e?"/":""):"")+e}function ce(e){let[t,r=""]=e.replace(/^#/,"").split("?"),s=t.split("/"),n=Object.keys(w).find(h=>w[h].routePrefix===s[0]&&s[0])||"statistics";w[n].routePrefix&&s.shift();let[p="",d]=s;return{courseId:n,page:p,id:d,path:s.join("/"),query:new URLSearchParams(r)}}var Q=new Map;async function le(e){let t=await fetch(e,{cache:"no-cache"});if(!t.ok)throw new Error(`Could not load content: ${t.status}`);return t.json()}async function Re(e){let t=new URL(w[e].manifest,document.baseURI),r=await le(t),s=await Promise.all(r.lectures.map(n=>le(new URL(n,t))));return{...r,lectures:s}}function de(e){return Q.has(e)||Q.set(e,Re(e).catch(t=>{throw Q.delete(e),t})),Q.get(e)}var pe={university:'<path d="m3 9 9-6 9 6M4 10h16M6 10v9m6-9v9m6-9v9M3 21h18"/><path d="M11 7h2"/>',graduation:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6m4-2v7"/>',book:'<path d="M4 4h6a3 3 0 0 1 3 3v14a4 4 0 0 0-4-3H4z"/><path d="M22 4h-6a3 3 0 0 0-3 3v14a4 4 0 0 1 4-3h5z"/>',search:'<circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 4.5 4.5"/>',bolt:'<path d="m14 2-10 12h7l-1 8 10-12h-7z"/>',check:'<path d="m5 12 4 4 10-10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cards:'<rect x="7" y="4" width="13" height="17" rx="3"/><path d="m6 18-3-1 2-14 11-1 1 2M11 10h5m-5 4h3"/>',image:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 6-6 4 4 3-3 5 5"/>',chart:'<path d="M4 4v16h17M8 16v-4m5 4V7m5 9v-6"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',mean:'<path d="M5 5h14M5 9l5 6-5 6m14-12-5 6 5 6"/>',spread:'<path d="M2 19h20M3 17C7 17 7 5 12 5s5 12 9 12M12 4v15"/>',sample:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="9" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="16" cy="15" r="1"/><circle cx="8" cy="16" r="1"/><circle cx="12" cy="12" r="2"/>',regression:'<path d="M3 3v18h18M6 17 20 5"/><circle cx="8" cy="11" r="1"/><circle cx="13" cy="13" r="1"/><circle cx="16" cy="6" r="1"/>',time:'<path d="M3 19h18M4 15l5-6 5 3 6-8"/><path d="M16 4h4v4"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',chevron:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m14 5-7 7 7 7"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8"/>',bookmark:'<path d="M6 3h12v19l-6-4-6 4z"/>',rotate:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><path d="M10 10h4v4h-4z"/>',terminal:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l3 4h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',trophy:'<path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v3a4 4 0 0 0 5 4m7-7h4v3a4 4 0 0 1-5 4m-3 1v6m-4 2h8"/>'},o=(e,t="")=>`<svg class="icon ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pe[e]||pe.book}</svg>`;function I(e){i("#toast").textContent=e,i("#toast").classList.add("visible"),window.clearTimeout(I.timer),I.timer=window.setTimeout(()=>i("#toast").classList.remove("visible"),2700)}var x=(e,t,r="primary",s="")=>a`<a class="button ${r}" href="${f(t)}">${s?o(s):""}${e}</a>`;function ue(e){try{let t=JSON.parse(localStorage.getItem(w[e].storage));return{read:[],saved:[],attempts:[],known:[],...t}}catch{return{read:[],saved:[],attempts:[],known:[]}}}function C(){try{localStorage.setItem(S().storage,JSON.stringify(l))}catch{I("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0430\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441.")}let e=i(".progress-dot"),t=i(".nav-progress");e&&(e.textContent=`${l.read.length}/${v.length}`),t&&t.setAttribute("aria-label",`\u041C\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441: ${l.read.length} \u0438\u0437 ${v.length} \u0442\u0435\u043C \u0438\u0437\u0443\u0447\u0435\u043D\u043E`)}function me(){let e=P(L);return _({id:"course",label:"\u041F\u0440\u0435\u0434\u043C\u0435\u0442",name:w[y]?.title||(e.length?"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442":"\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u043E\u0432"),menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442",options:e.map(([t,r])=>({href:J(t),title:r.short,description:r.teacher||r.title,symbol:r.icon,current:t===y})),empty:"\u0414\u043B\u044F \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442\u0430 \u0438 \u043A\u0443\u0440\u0441\u0430 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."})}function _({id:e,label:t,name:r,menuLabel:s,options:n,empty:p}){return a`<div class="course-picker study-picker-${e}">
    <button
      type="button"
      class="course-trigger"
      id="${e}-picker"
      aria-label="Выбрать ${t.toLocaleLowerCase("ru")}. Сейчас: ${c(r)}"
      aria-expanded="false"
      aria-controls="${e}-menu"
    >
      <span class="course-trigger-copy"
        ><span class="course-trigger-label">${t}</span>
        <span class="course-trigger-name">${c(r)}</span></span
      >
      <span class="course-trigger-chevron">${o("chevron")}</span>
    </button>
    <nav
      class="course-menu"
      id="${e}-menu"
      aria-label="Выбор ${e==="course"?"\u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430":e==="faculty"?"\u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442\u0430":"\u043A\u0443\u0440\u0441\u0430"}"
      hidden
    >
      <p class="course-menu-label">${s}</p>
      ${n.length?n.map(d=>a`<a
                    class="course-option"
                    href="${d.href}"
                    ${d.current?'aria-current="true"':""}
                  >
                    <span class="course-option-icon">${o(d.symbol)}</span>
                    <span class="course-option-copy"
                      ><span class="course-option-title">${c(d.title)}</span>
                      <span class="course-option-description"
                        >${c(d.description)}</span
                      ></span
                    >
                    <span class="course-option-status"
                      >${o(d.current?"check":"chevron")}
                      ${d.current?'<span class="sr-only">\u0412\u044B\u0431\u0440\u0430\u043D</span>':""}</span
                    >
                  </a>`).join(""):a`<p class="study-picker-empty">${c(p)}</p>`}
    </nav>
  </div>`}function he(e){let t=e.querySelector(".course-trigger"),r=e.querySelector(".course-menu"),s=[...r.querySelectorAll("a")],n=new window.AbortController,{signal:p}=n,d=(h,q=!1)=>{t.setAttribute("aria-expanded",String(h)),r.hidden=!h,q&&t.focus()};return t.addEventListener("click",()=>d(r.hidden),{signal:p}),e.addEventListener("keydown",h=>{if(h.key==="Escape"&&!r.hidden)h.preventDefault(),d(!1,!0);else if(s.length&&["ArrowDown","ArrowUp","Home","End"].includes(h.key)){h.preventDefault(),d(!0);let q=s.indexOf(document.activeElement),j=h.key==="Home"?0:h.key==="End"?s.length-1:h.key==="ArrowDown"?(q+1)%s.length:(q<0?s.length-1:q-1+s.length)%s.length;s[j].focus()}},{signal:p}),r.addEventListener("click",h=>{h.target.closest("a")&&d(!1)},{signal:p}),document.addEventListener("pointerdown",h=>{e.contains(h.target)||d(!1)},{signal:p}),document.addEventListener("focusin",h=>{e.contains(h.target)||d(!1)},{signal:p}),()=>n.abort()}function fe(){let{facultyId:e,year:t}=L;return a`<section class="study-context" aria-label="Факультет, курс и предмет">
    ${_({id:"faculty",label:"\u0424\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442",name:z[e].short,menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442",options:Object.entries(z).map(([r,s])=>({href:A({facultyId:r,year:t}),title:s.short,description:s.title,symbol:"university",current:r===e}))})}
    ${_({id:"year",label:"\u041A\u0443\u0440\u0441",name:`${t} \u043A\u0443\u0440\u0441`,menuLabel:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u0443\u0440\u0441",options:re.map(r=>({href:A({facultyId:e,year:r}),title:`${r} \u043A\u0443\u0440\u0441`,description:P({facultyId:e,year:r}).length?"\u0415\u0441\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B":"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B",symbol:"graduation",current:r===t}))})}
    ${me()}
  </section>`}function ve(e){let t=[...e.querySelectorAll(".course-picker")].map(he);return()=>t.forEach(r=>r())}var $e=()=>{};function se(e=!1){$e(),i("#header").className=`header ${e?"on-purple":""}`,i("#header").innerHTML=a`<div class="nav-wrap">
      <div class="nav-identity">
        <a class="brand" href="${f("")}" aria-label="ГГНТУ — Экзамены, главная"
          ><span class="brand-symbol"
            ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
          >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
        >
      </div>
      ${y?a`<nav class="desktop-nav" aria-label="Основная навигация">
                <a
                  href="${f("lectures")}"
                  class="${U.startsWith("lecture")?"active":""}"
                  >Конспекты</a
                ><a
                  href="${f("quiz")}"
                  class="${U.startsWith("quiz")?"active":""}"
                  >Квизы</a
                ><a
                  href="${f("flashcards")}"
                  class="${U.startsWith("flashcards")?"active":""}"
                  >Карточки</a
                >
              </nav>
              <a
                class="nav-progress"
                href="${f("progress")}"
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
    ${fe()}
    <nav class="mobile-nav" aria-label="Мобильная навигация" hidden>
      <a href="${f("lectures")}">Конспекты</a><a href="${f("quiz")}">Квизы</a
      ><a href="${f("flashcards")}">Карточки</a
      ><a href="${f("progress")}">Мой прогресс</a>
    </nav>`,$e=ve(i(".study-context")),i(".mobile-menu")&&(i(".mobile-menu").onclick=t=>{let r=t.currentTarget.getAttribute("aria-expanded")==="true";t.currentTarget.setAttribute("aria-expanded",!r),i(".mobile-nav").hidden=r})}function ae(){if(!y){i("#footer").innerHTML=a`<div class="footer-wrap program-footer">
      <a class="brand" href="${f()}">ГГНТУ · Экзамены</a>
      <p>Материалы для твоего факультета и курса.<br />Выбирай предмет и готовься в своём темпе.</p>
      <span class="footer-note">Сделано для подготовки к экзамену</span>
    </div>`;return}i("#footer").innerHTML=a`<div class="footer-wrap">
    <a class="brand" href="${f("")}"
      ><span class="brand-symbol"
        ><img src="assets/brand/ggntu-emblem.svg" alt="" aria-hidden="true" /></span
      >ГГНТУ<span class="brand-dot"> · </span>Экзамены</a
    >
    <p>${c(S().title)}.<br />Твой конспект. Твой темп. Твой результат.</p>
    <div>
      <a href="${f("progress")}">Прогресс на этом устройстве</a>
    </div>
    <span class="footer-note">Сделано для подготовки к экзамену</span>
  </div>`}var F=(e,t)=>t[e%10===1&&e%100!==11?0:e%10>=2&&e%10<=4&&(e%100<12||e%100>14)?1:2],Y=e=>`${e} ${F(e,["\u0432\u043E\u043F\u0440\u043E\u0441","\u0432\u043E\u043F\u0440\u043E\u0441\u0430","\u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432"])}`,X=e=>`${e} \u043C\u0438\u043D`,ge=e=>{let t=[...e];for(let r=t.length-1;r>0;r--){let s=Math.floor(Math.random()*(r+1));[t[r],t[s]]=[t[s],t[r]]}return t};var xe=e=>{let t=e.sections.length;return`${t} ${F(t,["\u0440\u0430\u0437\u0434\u0435\u043B","\u0440\u0430\u0437\u0434\u0435\u043B\u0430","\u0440\u0430\u0437\u0434\u0435\u043B\u043E\u0432"])}`};function Pe(e){let t={cpu:'<rect x="95" y="23" width="88" height="84" rx="13" class="chart-ring"/><path d="M113 12v11m24-11v11m24-11v11m-48 84v12m24-12v12m24-12v12M83 43h12m-12 23h12m-12 23h12m88-46h13m-13 23h13m-13 23h13" class="chart-axis"/><rect x="118" y="46" width="42" height="38" rx="6"/><path d="M30 46h32m-32 19h22m169-19h29m-29 19h17" class="chart-dash"/>',layers:'<path d="m139 20 85 29-85 29-85-29zM54 68l85 29 85-29M54 87l85 29 85-29" class="curve"/><circle cx="139" cy="49" r="7" class="chart-dot"/>',terminal:'<rect x="39" y="17" width="204" height="101" rx="10" class="chart-ring"/><path d="M40 40h201m-182 18 17 14-17 14m28 0h34m28-27h64m-64 17h45m-45 17h58" class="curve"/><g class="chart-dots"><circle cx="56" cy="29" r="3"/><circle cx="67" cy="29" r="3"/><circle cx="78" cy="29" r="3"/></g>',folder:'<path d="M48 43V26h67l18 17h96v66H48z" class="chart-ring"/><path d="M48 52h181M77 72h57m-57 17h86" class="curve"/><circle cx="205" cy="84" r="7" class="chart-dot"/>'};return a`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${t[e.icon]||t.cpu}</svg
    ><span class="illustration-symbol">${o(e.icon)}</span>`}function Ue(e){let t;return e.id.includes("determin")?t='<path d="M80 23v83m120-83v83" class="curve"/><text x="104" y="49">a</text><text x="162" y="49">b</text><text x="104" y="91">c</text><text x="162" y="91">d</text><path d="m119 51 39 29m0-29-39 29" class="chart-dash"/><text x="207" y="70">\u0394</text>':e.category==="\u041C\u0430\u0442\u0440\u0438\u0446\u044B \u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u0438"?t='<path d="M91 22H76v85h15m98-85h15v85h-15" class="curve"/><text x="99" y="51">a\u2081\u2081</text><text x="156" y="51">a\u2081\u2082</text><text x="99" y="92">a\u2082\u2081</text><text x="156" y="92">a\u2082\u2082</text><path d="M93 65h93m-47-35v70" class="chart-axis"/>':e.category==="\u041B\u0438\u043D\u0435\u0439\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B"?t='<path d="M38 107h207M53 116V14" class="chart-axis"/><path d="m70 100 140-70M70 30l140 70" class="curve"/><path d="M140 65v42M53 65h87" class="chart-dash"/><circle cx="140" cy="65" r="6" class="chart-dot"/><text x="151" y="58">(x, y)</text>':e.category==="\u0410\u043D\u0430\u043B\u0438\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F"?t='<path d="M33 105h216M61 118V15" class="chart-axis"/><path d="m44 103 186-76" class="curve"/><circle cx="118" cy="73" r="5" class="chart-dot"/><text x="87" y="119">Ax + By + C = 0</text><path d="m118 73 23 48" class="chart-dash"/>':e.id.includes("basis")?t='<path d="M55 104h178M55 104V17" class="chart-axis"/><path d="M55 104h70m-10-7 10 7-10 7M55 104V56m-7 10 7-10 7 10M55 104l132-68m-13-1 13 1-7 12" class="curve"/><path d="M187 36v68H55" class="chart-dash"/><text x="129" y="123">i</text><text x="38" y="49">j</text><text x="196" y="34">a</text>':e.id.includes("product")?t='<path d="M62 105h150m-10-7 10 7-10 7M62 105l87-83m-13 3 13-3-3 13" class="curve"/><path d="M102 105a40 40 0 0 0-12-29" class="chart-axis"/><text x="107" y="92">\u03C6</text><text x="217" y="107">a</text><text x="155" y="25">b</text><text x="166" y="58">a \xB7 b</text>':t='<path d="M49 103h94m-10-7 10 7-10 7M49 103l53-74m-12 5 12-5-1 13M49 103 196 29m-13-1 13 1-7 12" class="curve"/><path d="m143 103 53-74h-94" class="chart-dash"/><text x="99" y="122">a</text><text x="67" y="54">b</text><text x="145" y="57">a + b</text>',a`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${t}</svg
    ><span class="illustration-symbol">${o(e.icon)}</span>`}function ye(e,t){let r=e.icon||"chart";if(y==="os"||y==="informatics")return Pe(e);if(y==="mathematics")return Ue(e);let s;return r==="spread"||r==="mean"?s='<path d="M25 92h230" class="chart-axis"/><path d="M27 89C75 89 83 24 137 24s60 65 116 65" class="curve"/><path d="M137 28v64" class="chart-dash"/><text x="129" y="118">x\u0304</text><circle cx="137" cy="24" r="6" class="chart-dot"/>':r==="regression"?s='<path d="M30 14v80h225" class="chart-axis"/><path d="m44 83 190-59" class="curve"/><g class="chart-dots"><circle cx="61" cy="73" r="5"/><circle cx="92" cy="76" r="5"/><circle cx="112" cy="58" r="5"/><circle cx="152" cy="59" r="5"/><circle cx="178" cy="37" r="5"/><circle cx="222" cy="30" r="5"/></g><text x="155" y="113">y = a + bx</text>':r==="time"?s='<path d="M25 96h230" class="chart-axis"/><path d="m35 77 44-22 42 13 40-37 40 14 42-29" class="curve"/><g class="chart-dots"><circle cx="35" cy="77" r="5"/><circle cx="79" cy="55" r="5"/><circle cx="121" cy="68" r="5"/><circle cx="161" cy="31" r="5"/><circle cx="201" cy="45" r="5"/><circle cx="243" cy="16" r="5"/></g>':r==="sample"?s='<g class="chart-dots"><circle cx="65" cy="35" r="6"/><circle cx="102" cy="25" r="6"/><circle cx="135" cy="43" r="6"/><circle cx="176" cy="29" r="6"/><circle cx="218" cy="43" r="6"/><circle cx="49" cy="79" r="6"/><circle cx="94" cy="75" r="6"/><circle cx="140" cy="85" r="6"/><circle cx="181" cy="72" r="6"/><circle cx="228" cy="87" r="6"/></g><ellipse cx="116" cy="67" rx="50" ry="42" class="chart-ring"/><text x="185" y="114">n \u2282 N</text>':s='<path d="M26 96h230" class="chart-axis"/><rect x="45" y="56" width="30" height="39" rx="6"/><rect x="91" y="32" width="30" height="63" rx="6"/><rect x="137" y="17" width="30" height="78" rx="6"/><rect x="183" y="45" width="30" height="50" rx="6"/><path d="M40 43c56-24 110-38 178-12" class="chart-dash"/>',a`<svg class="lesson-illustration" viewBox="0 0 280 130" aria-hidden="true">
      ${s}</svg
    ><span class="illustration-symbol">${o(r)}</span>`}function W(e,t=0){let r=l.read.includes(e.id);return a`<article class="lesson-card">
    <a
      class="lesson-art ${c(e.color||"purple")}"
      href="${f(`lecture/${e.id}`)}"
      tabindex="-1"
      aria-hidden="true"
      >${ye(e,t)}<span class="art-label">${c(e.category)}</span
      >${r?a`<span class="read-chip">${o("check")}Изучено</span>`:""}</a
    >
    <div class="lesson-card-body">
      <div class="lesson-meta">
        <span>${o("book")}${xe(e)}</span
        ><button
          class="save-button icon-button ${l.saved.includes(e.id)?"is-saved":""}"
          data-save="${e.id}"
          aria-label="${l.saved.includes(e.id)?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E":"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043B\u0435\u043A\u0446\u0438\u044E"}: ${c(e.title)}"
          aria-pressed="${l.saved.includes(e.id)}"
        >
          ${o("bookmark")}
        </button>
      </div>
      <h3><a href="${f(`lecture/${e.id}`)}">${c(e.title)}</a></h3>
      <p>${c(e.description)}</p>
      <div class="card-bottom">
        <span>${o("clock")}${X(e.minutes)}</span
        ><a href="${f(`quiz/${e.id}`)}" class="quiz-link">${o("bolt")}Быстрый квиз</a>
      </div>
    </div>
  </article>`}var De={informatics:{headline:"\u0420\u0430\u0437\u0431\u0435\u0440\u0438\u0441\u044C \u0432 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0442\u0438\u043A\u0435.",introduction:"\u0421\u0438\u0441\u0442\u0435\u043C\u044B \u0441\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F, \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430:",description:"\u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u044B \u043F\u043E \u0437\u0430\u043F\u0438\u0441\u044F\u043C \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0425\u0430\u0432\u044B \u0421\u0435\u0439\u0442\u0445\u0430\u043C\u0437\u0430\u0442\u043E\u0432\u043D\u044B, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0438 \u043A\u0432\u0438\u0437\u044B.",symbols:["1010\u2082","CPU"],materials:"\u041E\u0442 \u043A\u043E\u0434\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F<br>\u0434\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0430",question:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u043D\u0430 \u0441\u0443\u043C\u043C\u0430<br>1 + 1 \u0432 \u0434\u0432\u043E\u0438\u0447\u043D\u043E\u0439<br>\u0441\u0438\u0441\u0442\u0435\u043C\u0435 \u0441\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F?",distractor:"11\u2082",answer:"10\u2082",explanation:"\u0412 \u0440\u0430\u0437\u0440\u044F\u0434\u0435 \u043F\u0438\u0448\u0435\u043C 0, \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u043C \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439.",study:"\u041F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u044F, \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0432\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F \u0438 \u0441\u0445\u0435\u043C\u044B."},statistics:{headline:"\u041F\u043E\u0439\u043C\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443.",introduction:"\u0412\u0441\u0451 \u0434\u043B\u044F \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0430 \u043F\u043E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u043C\u0435\u0442\u043E\u0434\u0430\u043C \u0430\u043D\u0430\u043B\u0438\u0437\u0430 \u0434\u0430\u043D\u043D\u044B\u0445:",description:"\u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u043E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u044F, \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435.",symbols:["x\u0304","\u03C3\xB2"],materials:"\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043F\u043E\u043D\u044F\u0442\u0438\u044F<br>\u0434\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0444\u043E\u0440\u043C\u0443\u043B\u044B",question:"\u0427\u0442\u043E \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442<br>\u0441\u0440\u0435\u0434\u043D\u0435\u0435 \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435<br>\u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u0435?",distractor:"\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0430",answer:"\u0420\u0430\u0437\u0431\u0440\u043E\u0441 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0439 \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E",explanation:"\u0412\u0435\u0440\u043D\u043E! \u0427\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u03C3, \u0442\u0435\u043C \u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0440\u0430\u0437\u0431\u0440\u043E\u0441.",study:"\u041E\u0431\u044A\u044F\u0441\u043D\u0435\u043D\u0438\u044F, \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043D\u0438\u043C\u0430\u043D\u0438\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u0442\u0435\u043C\u044B."},os:{headline:"\u0420\u0430\u0437\u0431\u0435\u0440\u0438\u0441\u044C \u0432 \u041E\u0421.",introduction:"\u041F\u0440\u043E\u0446\u0435\u0441\u0441\u044B, \u043F\u0430\u043C\u044F\u0442\u044C, Windows \u0438 Linux:",description:"\u043F\u043E\u043D\u044F\u0442\u043D\u044B\u0435 \u043B\u0435\u043A\u0446\u0438\u0438, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \u0432 \u043E\u0434\u043D\u043E\u043C \u043C\u0435\u0441\u0442\u0435.",symbols:[">_","{ }"],materials:"\u041E\u0442 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u044F\u0434\u0440\u0430<br>\u0434\u043E \u043A\u043E\u043C\u0430\u043D\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0438",question:"\u0427\u0442\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442<br>\u043F\u0440\u0438 \u0432\u044B\u0442\u0435\u0441\u043D\u0435\u043D\u0438\u0438<br>\u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0430?",distractor:"\u041F\u0440\u043E\u0446\u0435\u0441\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442\u0441\u044F",answer:"\u041F\u0440\u043E\u0446\u0435\u0441\u0441 \u0443\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440",explanation:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B.",study:"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u041E\u0421, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u043F\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C \u043B\u0435\u043A\u0446\u0438\u0439."},mathematics:{headline:"\u041F\u043E\u0439\u043C\u0438 \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0443.",introduction:"\u041C\u0430\u0442\u0440\u0438\u0446\u044B, \u043B\u0438\u043D\u0435\u0439\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0432\u0435\u043A\u0442\u043E\u0440\u044B:",description:"\u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u044B \u043F\u043E \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0430\u043C \u042D\u0441\u043C\u0438\u0440\u044B \u0414\u043E\u043A\u0443\u0435\u0432\u043D\u044B, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0438 \u043A\u0432\u0438\u0437\u044B.",symbols:["det A","a\u20D7 \xB7 b\u20D7"],materials:"\u041E\u0442 \u043C\u0430\u0442\u0440\u0438\u0446<br>\u0434\u043E \u0432\u0435\u043A\u0442\u043E\u0440\u043D\u043E\u0439 \u0430\u043B\u0433\u0435\u0431\u0440\u044B",question:"\u0427\u0435\u043C\u0443 \u0440\u0430\u0432\u0435\u043D \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044C<br>\u043C\u0430\u0442\u0440\u0438\u0446\u044B \u0441 \u0440\u044F\u0434\u0430\u043C\u0438<br>(1, 2) \u0438 (3, 4)?",distractor:"2",answer:"\u22122",explanation:"1 \xB7 4 \u2212 2 \xB7 3 = \u22122.",study:"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u044F, \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0438 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0441 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u044F\u043C\u0438."},mathematics2:{headline:"\u041F\u043E\u0439\u043C\u0438 \u043C\u0430\u0442\u0435\u043C\u0430\u0442\u0438\u043A\u0443.",introduction:"\u0414\u0438\u0444\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0443\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u0438 \u0440\u044F\u0434\u044B:",description:"\u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B 2 \u043A\u0443\u0440\u0441\u0430 \u042D\u0441\u043C\u0438\u0440\u044B \u0414\u043E\u043A\u0443\u0435\u0432\u043D\u044B, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0438 \u043A\u0432\u0438\u0437\u044B.",symbols:["y\u2032","\u03A3 a\u2099"],materials:"\u041E\u0442 \u0434\u0438\u0444\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0445 \u0443\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0439<br>\u0434\u043E \u0440\u044F\u0434\u043E\u0432",question:"\u041A\u0430\u043A\u0430\u044F \u0444\u0443\u043D\u043A\u0446\u0438\u044F<br>\u0440\u0435\u0448\u0430\u0435\u0442 \u0443\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435<br>y\u2032 = 2x?",distractor:"y = 2x + C",answer:"y = x\xB2 + C",explanation:"\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u043D\u0430\u044F x\xB2 + C \u0440\u0430\u0432\u043D\u0430 2x.",study:"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u044F, \u043C\u0435\u0442\u043E\u0434\u044B \u0438 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0441 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u043C\u0438 \u0432\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F\u043C\u0438."}};function be(){let e=v.find(r=>!l.read.includes(r.id))||v[0],t=De[y];i("#main").innerHTML=a`<section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-content">
        <span class="hero-pill">${o("check")}По твоим лекциям. Без регистрации.</span>
        <h1>${t.headline}<br /><span>Сдай с уверенностью.</span></h1>
        <p class="hero-description">
          ${t.introduction}<br class="desktop-break" />
          ${t.description}
        </p>
        <div class="hero-actions">
          ${x("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0443",`#lecture/${e.id}`,"light","book")}${x("\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0435\u0431\u044F","#quiz","ghost","bolt")}
        </div>
        <div class="hero-benefits">
          <span>${o("check")}Лекции простым языком</span
          ><span>${o("check")}Тесты с объяснениями</span
          ><span>${o("check")}В своём темпе</span>
        </div>
      </div>
      <span class="hero-scribble scribble-left">${t.symbols[0]}</span
      ><span class="hero-scribble scribble-right">${t.symbols[1]}</span>
    </section>
    <div class="container">
      <section class="materials-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">Твоя база знаний</span>
            <h2>${t.materials}</h2>
            <p>Выбирай тему, разбирайся в теории и сразу закрепляй.</p>
          </div>
          <a class="text-link" href="${f("lectures")}">Все конспекты ${o("chevron")}</a>
        </div>
        <div class="filter-row" role="group" aria-label="Разделы лекций">
          ${["\u0412\u0441\u0435 \u0442\u0435\u043C\u044B",...S().categories].map((r,s)=>a`<button class="filter-chip ${s===0?"selected":""}" data-home-filter="${r}">${r}</button>`).join("")}
        </div>
        <div id="home-grid" class="lesson-grid">
          ${v.slice(0,6).map(W).join("")}
        </div>
      </section>
      <section class="practice-banner">
        <div>
          <span class="banner-pill">${o("bolt")}5 вопросов · около 3 минут</span>
          <h2>Прочитал? Теперь<br />проверь, что запомнил.</h2>
          <p>Короткий квиз покажет, что уже получается,<br />а к чему стоит вернуться.</p>
          ${x("\u041F\u0440\u043E\u0439\u0442\u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437","#quiz/all","light","bolt")}
        </div>
        <div class="quiz-preview" aria-hidden="true">
          <div class="preview-top"><span>Проверим интуицию?</span><span>01 / 05</span></div>
          <h3>${t.question}</h3>
          <div class="preview-option">${t.distractor}</div>
          <div class="preview-option correct">${o("check")}${t.answer}</div>
          <div class="preview-explanation">${t.explanation}</div>
          <div class="preview-dots"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </section>
      <section class="how-section">
        <h2>Подготовка, которая<br />складывается в результат</h2>
        <div class="how-grid">
          <article>
            <span class="how-icon mint">${o("book")}</span>
            <h3>Разберись в теме</h3>
            <p>${t.study}</p>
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
    </div>`,document.querySelectorAll("[data-home-filter]").forEach(r=>r.onclick=()=>{document.querySelectorAll("[data-home-filter]").forEach(s=>s.classList.toggle("selected",s===r)),i("#home-grid").innerHTML=v.filter(s=>r.dataset.homeFilter==="\u0412\u0441\u0435 \u0442\u0435\u043C\u044B"||s.category===r.dataset.homeFilter).slice(0,6).map(W).join("")})}function we(e=""){i("#main").innerHTML=a`<div class="container page">
    <div class="page-heading">
      <span class="eyebrow">${c(S().title)}</span>
      <h1>Конспекты к экзамену</h1>
      <p>
        ${y==="os"?"\u041B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442 \u043E\u0441\u043D\u043E\u0432 \u041E\u0421 \u0434\u043E \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u0435\u0432 Bash: \u0442\u0435\u043E\u0440\u0438\u044F, \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 \u043F\u0440\u0438\u043C\u0435\u0440\u044B.":"\u0412\u0441\u0435 \u0442\u0435\u043C\u044B \u0438\u0437 \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430: \u0442\u0435\u043E\u0440\u0438\u044F, \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u0444\u043E\u0440\u043C\u0443\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u044F."}
      </p>
    </div>
    <div class="catalog-toolbar">
      <div class="search-field">
        ${o("search")}<input
          id="catalog-search"
          type="search"
          value="${c(e)}"
          placeholder="Поиск по темам и определениям"
          aria-label="Поиск по лекциям"
        />
      </div>
      <label class="saved-filter"
        ><input type="checkbox" id="saved-only" />${o("bookmark")}Сохранённые</label
      >
    </div>
    <div class="filter-row" role="group" aria-label="Разделы">
      <button class="filter-chip selected" data-filter="all">Все темы</button>${S().categories.map(s=>a`<button class="filter-chip" data-filter="${s}">${s}</button>`).join("")}
    </div>
    <p id="search-count" class="result-count" aria-live="polite"></p>
    <div id="catalog-grid" class="lesson-grid"></div>
  </div>`;let t="all",r=()=>{let s=i("#catalog-search").value.toLocaleLowerCase("ru").trim(),n=i("#saved-only").checked,p=v.filter(d=>(t==="all"||d.category===t)&&(!n||l.saved.includes(d.id))&&(!s||JSON.stringify(d).toLocaleLowerCase("ru").includes(s)));i("#search-count").textContent=`${p.length} ${F(p.length,["\u0442\u0435\u043C\u0430","\u0442\u0435\u043C\u044B","\u0442\u0435\u043C"])}`,i("#catalog-grid").innerHTML=p.length?p.map(W).join(""):a`<div class="empty-state">
          ${o("search")}
          <h2>Ничего не нашлось</h2>
          <p>Попробуй другое слово или выбери все темы.</p>
          <button class="button primary" id="clear-search">Сбросить фильтры</button>
        </div>`,i("#clear-search")&&(i("#clear-search").onclick=()=>{i("#catalog-search").value="",i("#saved-only").checked=!1,t="all",document.querySelectorAll("[data-filter]").forEach(d=>d.classList.toggle("selected",d.dataset.filter==="all")),r()})};i("#catalog-search").oninput=r,i("#saved-only").onchange=r,document.querySelectorAll("[data-filter]").forEach(s=>s.onclick=()=>{t=s.dataset.filter,document.querySelectorAll("[data-filter]").forEach(n=>n.classList.toggle("selected",n===s)),r()}),r()}function T(){i("#main").innerHTML=a`<div class="container empty-state page">
    <h1>Кажется, эта тема потерялась</h1>
    <p>Все доступные темы собраны в конспектах курса.</p>
    ${x("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u044B","#lectures")}
  </div>`}function H(e){if(Array.isArray(e))return e.map(H).join("");if(e&&typeof e=="object"){let t=c(e.text??"");switch(e.type){case"strong":return a`<strong>${t}</strong>`;case"em":return a`<em>${t}</em>`;case"mark":return a`<mark>${t}</mark>`;default:return t}}return c(e)}var Me={definition:"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435",key:"\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043C\u044B\u0441\u043B\u044C",example:"\u041F\u0440\u0438\u043C\u0435\u0440",warning:"\u0412\u0430\u0436\u043D\u043E"};function ke(e){switch(e.type){case"paragraph":return a`<p>${H(e.content??e.text)}</p>`;case"heading":return a`<h3>${H(e.content??e.text)}</h3>`;case"formula":return a`<div class="formula-box">
        <span>${c(e.label||"\u0424\u043E\u0440\u043C\u0443\u043B\u0430")}</span>
        <div>${c(e.text)}</div>
      </div>`;case"code":return a`<pre
        class="code-block"
        role="region"
        tabindex="0"
        aria-label="Фрагмент кода"
      ><code>${c(e.text)}</code></pre>`;case"list":{let t=e.items.map(r=>a`<li>${H(r)}</li>`).join("");return e.ordered?a`<ol>
            ${t}
          </ol>`:a`<ul>
            ${t}
          </ul>`}case"table":return a`<div
        class="note-table-scroll"
        role="region"
        tabindex="0"
        aria-label="${c(e.caption||"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430")}"
      >
        <table class="note-table">
          ${e.caption?a`<caption>
                  ${c(e.caption)}
                </caption>`:""}
          <thead>
            <tr>
              ${e.columns.map(t=>a`<th scope="col">${H(t)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${e.rows.map(t=>a`<tr>
                    ${t.map(r=>a`<td>${H(r)}</td>`).join("")}
                  </tr>`).join("")}
          </tbody>
        </table>
      </div>`;case"figure":return a`<figure class="note-figure">
        <img src="${c(e.file)}" alt="${c(e.alt)}" loading="lazy" />
        ${e.caption?a`<figcaption>${c(e.caption)}</figcaption>`:""}
      </figure>`;case"note":return a`<p class="note-transcription">${H(e.content??e.text)}</p>`;case"callout":{let t=Object.hasOwn(Me,e.kind)?e.kind:"key",r=e.title||Me[t];return a`<aside
        class="note-callout note-callout-${t}"
        role="note"
        aria-label="${c(r)}"
      >
        <p class="note-callout-title">${c(r)}</p>
        ${e.blocks?.length?e.blocks.map(ke).join(""):a`<p>${H(e.content??e.text)}</p>`}
      </aside>`}default:return""}}function qe(e){return e.blocks.map(ke).join("")}function Le(e){let t=M(e);if(!t)return T();let r=v.indexOf(t),s=l.read.includes(e);i("#main").innerHTML=a`<div class="container page">
    <div class="breadcrumbs">
      <a href="${f("lectures")}">Все конспекты</a>${o("chevron")}<span
        >${c(t.category)}</span
      >
    </div>
    <div class="reading-layout">
      <aside class="reading-sidebar">
        <span class="eyebrow">В этой лекции</span>
        <nav aria-label="Содержание лекции">
          ${t.sections.map((n,p)=>a`<a href="${f(`section-${p}`)}" data-section="${p}" class="${p===0?"current":""}">${c(n.heading)}</a>`).join("")}
        </nav>
        <div class="sidebar-quiz">
          ${o("bolt")}
          <h3>Закрепим?</h3>
          <p>${Y(Math.min(5,t.questions.length))} по этой теме</p>
          ${x("\u041D\u0430\u0447\u0430\u0442\u044C \u043A\u0432\u0438\u0437",`#quiz/${t.id}`,"primary")}
        </div>
      </aside>
      <article class="lecture-article${t.edition==="study"?" study-article":""}">
        <div class="lecture-category ${t.color}">${o(t.icon)}${c(t.category)}</div>
        <h1>${c(t.title)}</h1>
        <p class="lecture-lead">${c(t.description)}</p>
        <div class="reading-meta">
          <span>${o("clock")}${X(t.minutes)} на чтение</span
          ><button
            class="inline-save ${l.saved.includes(e)?"is-saved":""}"
            data-save="${e}"
            aria-pressed="${l.saved.includes(e)}"
          >
            ${o("bookmark")}Сохранить
          </button>
        </div>
        <div class="article-divider"></div>
        ${t.sections.map((n,p)=>a`<section class="article-section" id="section-${p}">
                <h2>${c(n.heading)}</h2>
                ${n.blocks?qe(n):a`${(n.paragraphs||[]).map(d=>a`<p>${c(d)}</p>`).join("")}${n.formula?a`<div class="formula-box">
                              <span>Формула</span>
                              <div>${c(n.formula)}</div>
                            </div>`:""}${n.code?a`<pre class="code-block"><code>${c(n.code)}</code></pre>`:""}${n.example?a`<div class="example-box">
                              <span>${o("chart")}Разберём на примере</span>
                              <p>${c(n.example)}</p>
                            </div>`:""}`}
              </section>`).join("")}${!t.transcription&&t.terms?.length?a`<section class="article-section">
                <h2>Запомни главное</h2>
                <dl class="terms-list">
                  ${t.terms.map(n=>a`<div>
                          <dt>${c(n.term)}</dt>
                          <dd>${c(n.definition)}</dd>
                        </div>`).join("")}
                </dl>
                <a class="text-link" href="${f(`flashcards/${e}`)}"
                  >${o("cards")}Повторить на карточках</a
                >
              </section>`:""}${!t.transcription&&t.notes?.length?a`<div class="source-note">
                <h3>Уточнения к конспекту</h3>
                ${t.notes.map(n=>a`<p>${c(n)}</p>`).join("")}
              </div>`:""}
        <div class="lecture-complete">
          <div>
            ${o("check")}
            <h3>Ещё одна тема стала понятнее</h3>
            <p>Отметь лекцию и проверь себя на практике.</p>
          </div>
          <button class="button ${s?"secondary":"primary"}" id="mark-read">
            ${o("check")}${s?"\u0422\u0435\u043C\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0438\u0437\u0443\u0447\u0435\u043D\u043D\u043E\u0439"}</button
          >${x("\u041F\u0440\u043E\u0439\u0442\u0438 \u043A\u0432\u0438\u0437",`#quiz/${e}`,"secondary","bolt")}
        </div>
        ${y==="os"?a`<div class="course-resource-links">
                ${t.id==="os-processes"?x("\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F","#scheduling","primary","cpu"):""}${x("\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u0430\u0442\u0442\u0435\u0441\u0442\u0430\u0446\u0438\u0438","#practice","secondary","cards")}
              </div>`:""}
        <div class="lecture-pagination">
          ${r>0?a`<a href="${f(`lecture/${v[r-1].id}`)}"
                  >${o("back")}<span
                    >Предыдущая тема<strong>${c(v[r-1].title)}</strong></span
                  ></a
                >`:"<span></span>"}${r<v.length-1?a`<a href="${f(`lecture/${v[r+1].id}`)}"
                  ><span>Следующая тема<strong>${c(v[r+1].title)}</strong></span
                  >${o("chevron")}</a
                >`:""}
        </div>
      </article>
    </div>
  </div>`,document.querySelectorAll("[data-section]").forEach(n=>n.onclick=p=>{p.preventDefault(),i(`#section-${n.dataset.section}`).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),document.querySelectorAll("[data-section]").forEach(d=>d.classList.toggle("current",d===n))}),i("#mark-read").onclick=()=>{l.read=l.read.includes(e)?l.read.filter(p=>p!==e):[...l.read,e],C();let n=i("#mark-read");n.innerHTML=o("check")+(l.read.includes(e)?"\u0422\u0435\u043C\u0430 \u0438\u0437\u0443\u0447\u0435\u043D\u0430":"\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0438\u0437\u0443\u0447\u0435\u043D\u043D\u043E\u0439"),n.className=`button ${l.read.includes(e)?"secondary":"primary"}`,I(l.read.includes(e)?"\u0422\u0435\u043C\u0430 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u0430. \u041E\u0442\u043B\u0438\u0447\u043D\u044B\u0439 \u0448\u0430\u0433 \u043A \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0443!":"\u041E\u0442\u043C\u0435\u0442\u043A\u0430 \u0441\u043D\u044F\u0442\u0430")}}var u=null,K=null;function Se(){i("#main").innerHTML=a`<div class="container page">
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
          ${x("\u041D\u0430\u0447\u0430\u0442\u044C \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437","#quiz/all","primary","bolt")}
        </div>
        <span class="mode-watermark">5</span>
      </article>
      <article class="mode-card dark">
        <span class="mode-icon">${o("trophy")}</span>
        <div>
          <span>Пробный экзамен</span>
          <h2>Готов к экзамену?<br />Давай проверим.</h2>
          <p>20 вопросов, 15 минут.<br />Все ответы и объяснения — в конце.</p>
          ${x("\u041F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D","#exam","lime","trophy")}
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
      ${v.map(e=>a`<a class="topic-quiz" href="${f(`quiz/${e.id}`)}"
              ><span class="topic-icon ${e.color}">${o(e.icon)}</span>
              <div>
                <h3>${c(e.title)}</h3>
                <span
                  >${Y(Math.min(5,e.questions.length))} ·
                  ${O(e.id)?`\u043B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 ${O(e.id)}%`:"\u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D"}</span
                >
              </div>
              ${o("chevron")}</a
            >`).join("")}
    </div>
  </div>`}function Z(e="all",t=!1){if(e!=="all"&&!M(e))return T();clearInterval(K);let r=e==="all"?B:B.filter(s=>s.lecture===e);u={topic:e,exam:t,questions:ge(r).slice(0,t?20:5),index:0,answers:[],selected:null,revealed:!1,deadline:Date.now()+900*1e3,started:Date.now()},G(),t&&(K=setInterval(()=>{if(!u||!u.exam)return;let s=Math.max(0,Math.ceil((u.deadline-Date.now())/1e3));i("#exam-timer")&&(i("#exam-timer").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),s===0&&Ce(!0)},1e3))}function G(){let e=u.questions[u.index],t=u.questions.length,r=u.revealed&&!u.exam;i("#main").innerHTML=a`<div class="quiz-page">
    <div class="quiz-top">
      <a href="${f("quiz")}" class="quiz-close" aria-label="Выйти из квиза"
        >${o("close")}</a
      ><span
        >${u.exam?"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D":u.topic==="all"?"\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u043A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443":c(M(u.topic).title)}</span
      >${u.exam?a`<span class="timer">${o("clock")}<b id="exam-timer">${Math.floor(Math.max(0,u.deadline-Date.now())/6e4)}:${String(Math.floor(Math.max(0,u.deadline-Date.now())/1e3)%60).padStart(2,"0")}</b></span>`:a`<span>${u.index+1} / ${t}</span>`}
    </div>
    <div class="quiz-progress"><span style="width:${u.index/t*100}%"></span></div>
    <div class="question-card">
      <span class="question-kicker"
        >${u.exam?`\u0412\u043E\u043F\u0440\u043E\u0441 ${u.index+1} \u0438\u0437 ${t}`:c(M(e.lecture).category)}</span
      >
      <h1>${c(e.prompt)}</h1>
      <div class="answer-options" role="group" aria-label="Варианты ответа">
        ${e.options.map((s,n)=>a`<button class="answer-option ${u.selected===n?"chosen":""} ${r&&n===e.correct?"correct":""} ${r&&u.selected===n&&n!==e.correct?"incorrect":""}" data-answer="${n}" ${r?"disabled":""}><span class="answer-letter">${r&&n===e.correct?o("check"):["\u0410","\u0411","\u0412","\u0413"][n]}</span><span>${c(s)}</span>${u.selected===n&&!r?'<span class="selection-dot"></span>':""}</button>`).join("")}
      </div>
      ${r?a`<div
              class="answer-feedback ${u.selected===e.correct?"success":"try-again"}"
              role="status"
            >
              <strong
                >${o(u.selected===e.correct?"check":"book")}${u.selected===e.correct?"\u0412\u0441\u0451 \u0432\u0435\u0440\u043D\u043E!":"\u0420\u0430\u0437\u0431\u0435\u0440\u0451\u043C\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435"}</strong
              >
              <p>${c(e.explanation)}</p>
              <a href="${f(`lecture/${e.lecture}`)}">Вернуться к материалу</a>
            </div>`:""}
      <div class="question-bottom">
        <span
          >${u.exam?"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0420\u0430\u0437\u0431\u043E\u0440 \u0431\u0443\u0434\u0435\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435.":r?"\u0415\u0449\u0451 \u043D\u0435\u043C\u043D\u043E\u0433\u043E \u2014 \u0438 \u0442\u0435\u043C\u0430 \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u0441\u044F.":"\u041E\u0448\u0438\u0431\u0430\u0442\u044C\u0441\u044F \u0437\u0434\u0435\u0441\u044C \u2014 \u0447\u0430\u0441\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0438."}</span
        ><button class="button primary" id="quiz-next" ${u.selected===null?"disabled":""}>
          ${r||u.exam?u.index===t-1?"\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0432\u043E\u043F\u0440\u043E\u0441":"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442"}
        </button>
      </div>
    </div>
    <p class="quiz-footnote">
      ${o("book")}Все вопросы составлены по материалам твоего конспекта
    </p>
  </div>`,document.querySelectorAll("[data-answer]").forEach(s=>s.onclick=()=>{u.selected=Number(s.dataset.answer),G()}),i("#quiz-next").onclick=()=>{if(u.selected!==null){if(!u.exam&&!u.revealed){u.revealed=!0,u.answers[u.index]=u.selected,G();return}u.answers[u.index]=u.selected,u.index+1>=t?Ce():(u.index++,u.selected=null,u.revealed=!1,G(),window.scrollTo(0,0))}}}function Ce(e=!1){if(clearInterval(K),!u)return;let t=u;u=null;let r=t.questions.filter((p,d)=>p.correct===t.answers[d]).length,s=Math.round(r/t.questions.length*100);l.attempts.push({topic:t.topic,exam:t.exam,score:r,total:t.questions.length,date:new Date().toISOString(),duration:Math.round((Date.now()-t.started)/1e3)}),l.attempts=l.attempts.slice(-100),C(),i("#main").innerHTML=a`<div class="container result-page">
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
        ${x("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437",t.exam?"#exam":`#quiz/${t.topic}`,"primary","rotate")}${x("\u041A \u043A\u043E\u043D\u0441\u043F\u0435\u043A\u0442\u0430\u043C","#lectures","secondary","book")}
      </div>
    </div>
    <div class="section-heading compact"><h2>Разбор ответов</h2></div>
    <div class="answer-review">
      ${t.questions.map((p,d)=>a`<article class="review-item">
              <span class="review-mark ${p.correct===t.answers[d]?"success":"wrong"}"
                >${o(p.correct===t.answers[d]?"check":"close")}</span
              >
              <div>
                <span class="eyebrow">Вопрос ${d+1}</span>
                <h3>${c(p.prompt)}</h3>
                <p>
                  Твой ответ:
                  <strong
                    >${t.answers[d]===void 0?"\u041D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430":c(p.options[t.answers[d]])}</strong
                  >
                </p>
                ${p.correct!==t.answers[d]?a`<p class="correct-text">Правильный ответ: ${c(p.options[p.correct])}</p>`:""}
                <p>${c(p.explanation)}</p>
                <a class="text-link" href="${f(`lecture/${p.lecture}`)}"
                  >${c(M(p.lecture).title)} ${o("chevron")}</a
                >
              </div>
            </article>`).join("")}
    </div>
  </div>`;let n=i(".result-actions a");n.onclick=p=>{p.preventDefault(),Z(t.topic,t.exam),window.scrollTo(0,0)},window.scrollTo(0,0)}function ze(){clearInterval(K),u=null}var $=null;function je(e="all"){if(e!=="all"&&!M(e))return T();$={cards:v.filter(r=>e==="all"||r.id===e).flatMap(r=>r.terms.map((s,n)=>({...s,id:`${r.id}:${n}`,lecture:r.id}))),index:0,flipped:!1},i("#main").innerHTML=a`<div class="container page flash-page">
    <div class="page-heading">
      <span class="eyebrow">Вспомни, прежде чем подсмотреть</span>
      <h1>Главное — на карточках</h1>
      <p>Прочитай термин, вспомни определение и переверни карточку.</p>
    </div>
    <label class="select-label"
      >Тема<select id="flash-topic">
        <option value="all">Все темы</option>
        ${v.map(r=>a`<option value="${r.id}" ${e===r.id?"selected":""}>${c(r.title)}</option>`).join("")}
      </select></label
    >
    <div id="flash-content"></div>
  </div>`,i("#flash-topic").onchange=r=>location.hash=f(`flashcards/${r.target.value}`),N()}function N(){if(!$.cards.length){i("#flash-content").innerHTML="<p>\u0412 \u044D\u0442\u043E\u0439 \u0442\u0435\u043C\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A.</p>";return}if($.index>=$.cards.length){i("#flash-content").innerHTML=a`<div class="flash-done">
      ${o("trophy")}
      <h2>Все карточки просмотрены</h2>
      <p>
        Отмечено знакомых: ${$.cards.filter(t=>l.known.includes(t.id)).length} из
        ${$.cards.length}.
      </p>
      <button class="button primary" id="flash-restart">Повторить ещё раз</button>
    </div>`,i("#flash-restart").onclick=()=>{$.index=0,$.flipped=!1,N()};return}let e=$.cards[$.index];i("#flash-content").innerHTML=a`<div class="flash-meta">
      <span>${c(M(e.lecture).title)}</span
      ><strong>${$.index+1} / ${$.cards.length}</strong>
    </div>
    <div class="quiz-progress">
      <span style="width:${$.index/$.cards.length*100}%"></span>
    </div>
    <button
      class="flash-card ${$.flipped?"flipped":""}"
      id="flip-card"
      aria-label="${$.flipped?"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0442\u0435\u0440\u043C\u0438\u043D":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435"}"
    >
      <span class="flash-card-label"
        >${$.flipped?"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435":"\u0427\u0442\u043E \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u044D\u0442\u043E\u0442 \u0442\u0435\u0440\u043C\u0438\u043D?"}</span
      ><strong>${c($.flipped?e.definition:e.term)}</strong
      ><span class="flash-hint"
        >${o("rotate")}${$.flipped?"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0442\u0435\u0440\u043C\u0438\u043D\u0443":"\u041D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043E\u0442\u0432\u0435\u0442"}</span
      >
    </button>
    <div class="flash-actions">
      ${$.flipped?a`<button class="button secondary" id="flash-again">Ещё повторю</button><button class="button primary" id="flash-known">${o("check")}Это я знаю</button>`:a`<button class="button primary" id="flash-reveal">Показать определение</button>`}
    </div>
    <p class="muted centered">
      ${o("cards")}Знакомых карточек:
      ${$.cards.filter(t=>l.known.includes(t.id)).length} из ${$.cards.length}
    </p>`,i("#flip-card").onclick=()=>{$.flipped=!$.flipped,N()},i("#flash-reveal")&&(i("#flash-reveal").onclick=()=>{$.flipped=!0,N()}),i("#flash-known")&&(i("#flash-known").onclick=()=>{l.known.includes(e.id)||l.known.push(e.id),C(),$.index++,$.flipped=!1,N()}),i("#flash-again")&&(i("#flash-again").onclick=()=>{l.known=l.known.filter(t=>t!==e.id),C(),$.index++,$.flipped=!1,N()})}function Ie(){let e=v.reduce((r,s)=>r+s.terms.length,0),t=l.attempts.length?Math.round(l.attempts.reduce((r,s)=>r+s.score/s.total*100,0)/l.attempts.length):0;i("#main").innerHTML=a`<div class="container page">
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
      ${x("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0443",`#lecture/${(v.find(r=>!l.read.includes(r.id))||v[0]).id}`,"primary","book")}
    </div>
    <div class="progress-topics">
      ${v.map(r=>a`<div><span class="progress-check ${l.read.includes(r.id)?"done":""}">${l.read.includes(r.id)?o("check"):o(r.icon)}</span><a href="${f(`lecture/${r.id}`)}">${c(r.title)}</a><span>${l.read.includes(r.id)?"\u0418\u0437\u0443\u0447\u0435\u043D\u043E":"\u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C"}</span><a class="text-link" href="${f(`quiz/${r.id}`)}">${O(r.id)?`${O(r.id)}% \u0432 \u043A\u0432\u0438\u0437\u0435`:"\u041F\u0440\u043E\u0439\u0442\u0438 \u043A\u0432\u0438\u0437"}</a></div>`).join("")}
    </div>
    <div class="section-heading compact"><h2>Последние результаты</h2></div>
    ${l.attempts.length?a`<div class="attempts">
            ${[...l.attempts].reverse().slice(0,10).map(r=>a`<div>
                    <span class="topic-icon ${r.exam?"mint":"purple"}"
                      >${o(r.exam?"trophy":"bolt")}</span
                    >
                    <div>
                      <strong
                        >${r.exam?"\u041F\u0440\u043E\u0431\u043D\u044B\u0439 \u044D\u043A\u0437\u0430\u043C\u0435\u043D":r.topic==="all"?"\u041A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443":c(M(r.topic)?.title||r.topic)}</strong
                      ><span
                        >${new Date(r.date).toLocaleDateString("ru-RU",{day:"numeric",month:"long"})}</span
                      >
                    </div>
                    <b>${r.score} / ${r.total}</b
                    ><span>${Math.round(r.score/r.total*100)}%</span>
                  </div>`).join("")}
          </div>`:a`<div class="empty-state">
            <h3>Первый квиз ещё впереди</h3>
            <p>Начни с пяти вопросов — это займёт всего несколько минут.</p>
            ${x("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u043A\u0432\u0438\u0437","#quiz/all","primary","bolt")}
          </div>`}
  </div>`}function Te(){l.reviewed=Array.isArray(l.reviewed)?l.reviewed:[],i("#main").innerHTML=a`<div class="container page practice-page">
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
      ${x("\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F","#scheduling","primary","cpu")}${x("\u041A\u0432\u0438\u0437 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u043A\u0443\u0440\u0441\u0443","#quiz/all","secondary","bolt")}
    </div>
    <div class="section-heading compact">
      <h2>Вопросы к аттестации</h2>
      <span id="assessment-count" class="muted" aria-live="polite"></span>
    </div>
    <div class="assessment-list">
      ${D.assessment.map(t=>a`<details class="assessment-item">
              <summary>
                <span class="source-number">${String(t.number).padStart(2,"0")}</span
                ><span>${c(t.title)}</span>${o("chevron")}
              </summary>
              <div class="assessment-answer">
                <span class="eyebrow">План ответа</span>
                <p>${c(t.answer)}</p>
                <a class="text-link" href="${f(`lecture/${t.lecture}`)}"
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
        ${D.homework.map((t,r)=>a`<article class="homework-card">
                <div class="homework-top">
                  <span>Задание ${r+1}</span
                  ><b>${t.points} ${F(t.points,["\u0431\u0430\u043B\u043B","\u0431\u0430\u043B\u043B\u0430","\u0431\u0430\u043B\u043B\u043E\u0432"])}</b>
                </div>
                <h3>${c(t.title)}</h3>
                <ol>
                  ${t.items.map(s=>a`<li>${c(s)}</li>`).join("")}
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
        ${x("CMD \u0438 PowerShell","#lecture/os-powershell","secondary","terminal")}${x("\u041A\u043E\u043C\u0430\u043D\u0434\u044B \u0438 Bash","#lecture/os-bash","secondary","terminal")}
      </div>
    </section>
  </div>`;let e=()=>i("#assessment-count").textContent=`\u041C\u043E\u0433\u0443 \u043E\u0431\u044A\u044F\u0441\u043D\u0438\u0442\u044C: ${l.reviewed.length} \u0438\u0437 ${D.assessment.length}`;document.querySelectorAll("[data-reviewed]").forEach(t=>t.onchange=()=>{let r=Number(t.dataset.reviewed);l.reviewed=t.checked?[...new Set([...l.reviewed,r])]:l.reviewed.filter(s=>s!==r),C(),e()}),e()}function He(e,t,r=2){if(!["fcfs","sjf","srtf","rr","priority"].includes(t))throw Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C");if(!Number.isInteger(r)||r<1||r>6)throw Error("\u041A\u0432\u0430\u043D\u0442: \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u043E\u0442 1 \u0434\u043E 6");if(!e.length||e.length>5)throw Error("\u041D\u0443\u0436\u043D\u043E \u043E\u0442 1 \u0434\u043E 5 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0432");let s=e.map((m,g)=>{if(!Number.isInteger(m.arrival)||m.arrival<0||m.arrival>15||!Number.isInteger(m.burst)||m.burst<1||m.burst>15||!Number.isInteger(m.priority)||m.priority<1||m.priority>5)throw Error("\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0435\u043B\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F: \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435 0\u201315, \u0434\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C 1\u201315, \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442 1\u20135.");return{...m,index:g,remaining:m.burst,first:null,finish:null}}),n=[],p=(m,g,b)=>{let k=n.at(-1);k&&k.id===m&&k.end===g?k.end=b:n.push({id:m,start:g,end:b})},d=0,h=0,q=(m,g)=>{m.first===null&&(m.first=d),p(m.id,d,d+g),d+=g,m.remaining-=g,m.remaining===0&&(m.finish=d,h++)};if(t==="rr"){let m=[...s].sort((k,V)=>k.arrival-V.arrival||k.index-V.index),g=[],b=()=>{for(;m.length&&m[0].arrival<=d;)g.push(m.shift())};for(;h<s.length;){if(b(),!g.length){let V=m[0].arrival;p(null,d,V),d=V,b()}let k=g.shift();q(k,Math.min(r,k.remaining)),b(),k.remaining&&g.push(k)}}else for(;h<s.length;){let m=s.filter(g=>g.remaining&&g.arrival<=d);if(!m.length){let g=Math.min(...s.filter(b=>b.remaining).map(b=>b.arrival));p(null,d,g),d=g;continue}m.sort((g,b)=>(t==="sjf"?g.burst-b.burst:t==="srtf"?g.remaining-b.remaining:t==="priority"?g.priority-b.priority:0)||g.arrival-b.arrival||g.index-b.index),q(m[0],t==="srtf"?1:m[0].remaining)}let j=s.map(m=>({id:m.id,arrival:m.arrival,burst:m.burst,first:m.first,finish:m.finish,turnaround:m.finish-m.arrival,waiting:m.finish-m.arrival-m.burst,response:m.first-m.arrival})),E=m=>j.reduce((g,b)=>g+b[m],0)/j.length;return{segments:n,results:j,total:d,averageWaiting:E("waiting"),averageTurnaround:E("turnaround"),averageResponse:E("response")}}function Ee(){i("#main").innerHTML=a`<div class="container page scheduling-page">
    <div class="breadcrumbs">
      <a href="${f("practice")}">Аттестация и практика</a>${o("chevron")}<span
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
            ${[{id:"A",arrival:0,burst:5,priority:2},{id:"B",arrival:1,burst:3,priority:1},{id:"C",arrival:2,burst:1,priority:3}].map((s,n)=>a`<tr>
                    <th scope="row"><span class="process-tag process-${n}">${s.id}</span></th>
                    ${["arrival","burst","priority"].map((p,d)=>a`<td><input aria-label="${["\u041F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0435","\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C","\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442"][d]} процесса ${s.id}" data-process="${n}" data-field="${p}" type="number" min="${p==="arrival"?0:1}" max="${p==="priority"?5:15}" value="${s[p]}" required /></td>`).join("")}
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
    ${x("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043B\u0435\u043A\u0446\u0438\u044E \u043E \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u0430\u0445","#lecture/os-processes","secondary","book")}
  </div>`;let e={fcfs:"FCFS: \u0433\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u044B \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u044E\u0442\u0441\u044F \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443 \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F, \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F.",sjf:"SJF: \u043F\u0440\u0438 \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0435\u043D\u0438\u0438 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440\u0430 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0433\u043E\u0442\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430. \u041F\u0440\u0438\u0448\u0435\u0434\u0448\u0430\u044F \u043F\u043E\u0437\u0436\u0435 \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u043D\u0435 \u0432\u044B\u0442\u0435\u0441\u043D\u044F\u0435\u0442 \u0443\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0443\u044E.",srtf:"SRTF: \u043A\u0430\u0436\u0434\u0443\u044E \u0435\u0434\u0438\u043D\u0438\u0446\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0433\u043E\u0442\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u0441 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u043C \u043E\u0441\u0442\u0430\u0432\u0448\u0438\u043C\u0441\u044F \u0432\u0440\u0435\u043C\u0435\u043D\u0435\u043C. \u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0442\u0435\u0441\u043D\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0438\u0439.",rr:"Round Robin: \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0432\u0430\u043D\u0442\u0430, \u0437\u0430\u0442\u0435\u043C \u043D\u0435\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u043A\u043E\u043D\u0435\u0446 \u043E\u0447\u0435\u0440\u0435\u0434\u0438.",priority:"\u041F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442\u043D\u044B\u0439 \u0430\u043B\u0433\u043E\u0440\u0438\u0442\u043C \u0431\u0435\u0437 \u0432\u044B\u0442\u0435\u0441\u043D\u0435\u043D\u0438\u044F: \u0438\u0437 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u0441 \u043D\u0430\u0438\u043C\u0435\u043D\u044C\u0448\u0438\u043C \u0447\u0438\u0441\u043B\u043E\u043C \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442\u0430. \u0420\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442\u0441\u044F \u0446\u0435\u043B\u0438\u043A\u043E\u043C."},t=i("#scheduler-form"),r=()=>{let s=i("#schedule-algorithm").value;if(i("#quantum-label").hidden=s!=="rr",!!t.reportValidity())try{let n=["A","B","C"].map((h,q)=>{let j={id:h};return document.querySelectorAll(`[data-process="${q}"]`).forEach(E=>j[E.dataset.field]=E.value===""?NaN:Number(E.value)),j}),p=He(n,s,Number(i("#schedule-quantum").value));i("#schedule-error").textContent="";let d=h=>h.toLocaleString("ru-RU",{maximumFractionDigits:2});i("#schedule-output").innerHTML=a`<div class="section-heading compact">
          <h2>Диаграмма выполнения</h2>
        </div>
        <p class="schedule-description">${e[s]}</p>
        <div class="gantt-scroll">
          <div
            class="gantt"
            role="img"
            aria-label="${c(p.segments.map(h=>`${h.id||"\u041F\u0440\u043E\u0441\u0442\u043E\u0439"} \u0441 ${h.start} \u0434\u043E ${h.end}`).join("; "))}"
          >
            ${p.segments.map(h=>a`<div class="gantt-segment ${h.id?"process-"+["A","B","C"].indexOf(h.id):"process-idle"}" style="flex:${h.end-h.start}"><strong>${h.id||"\u2014"}</strong><span>${h.start}–${h.end}</span></div>`).join("")}
          </div>
        </div>
        <div class="schedule-metrics">
          <div><span>Среднее ожидание</span><strong>${d(p.averageWaiting)}</strong></div>
          <div><span>Средний оборот</span><strong>${d(p.averageTurnaround)}</strong></div>
          <div><span>Средний отклик</span><strong>${d(p.averageResponse)}</strong></div>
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
              ${p.results.map((h,q)=>a`<tr>
                      <th scope="row"><span class="process-tag process-${q}">${h.id}</span></th>
                      <td>${h.first}</td>
                      <td>${h.finish}</td>
                      <td>${h.turnaround}</td>
                      <td>${h.waiting}</td>
                      <td>${h.response}</td>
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
        </div>`}catch(n){i("#schedule-error").textContent=n.message}};t.onsubmit=s=>{s.preventDefault(),r()},i("#schedule-algorithm").onchange=r,i("#schedule-reset").onclick=()=>{t.reset(),r()},r()}function Ae(){let{facultyId:e,year:t}=L,r=P(L);i("#main").innerHTML=r.length?a`<div class="container page program-page">
        <div class="page-heading">
          <span class="eyebrow">${c(z[e].short)} · ${t} курс</span>
          <h1>Выбери предмет</h1>
          <p>Лекции, квизы и карточки для твоего факультета и курса.</p>
        </div>
        <div class="program-subjects">
          ${r.map(([s,n])=>a`<a class="program-subject" href="${J(s)}">
                  <span class="program-subject-icon">${o(n.icon)}</span>
                  <h2>${c(n.title)}</h2>
                  <span class="text-link">Открыть материалы ${o("chevron")}</span>
                </a>`).join("")}
        </div>
      </div>`:a`<div class="container page program-page program-empty">
        <span class="program-empty-icon">${o("book")}</span>
        <span class="eyebrow">${c(z[e].short)} · ${t} курс</span>
        <h1>Материалы пока не добавлены</h1>
        <p>
          Для выбранных факультета и курса ещё нет предметов.<br />Выбери другой факультет или курс
          в блоке выше.
        </p>
        <a class="button primary" href="${A(R)}"
          >Открыть материалы ИПИТ · 2 курс ${o("chevron")}</a
        >
      </div>`}var ee=0;async function te(){let e=++ee,t=ce(location.hash),{page:r,id:s}=t;ze(),i("#main").setAttribute("aria-busy","true");try{if(r==="program"){let n=ie(t.query);ne(n),se(!0),ae(),i("#footer").hidden=!1,document.body.classList.remove("quiz-active"),Ae(),document.title=`${z[n.facultyId].short} \xB7 ${n.year} \u043A\u0443\u0440\u0441 \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`,document.querySelector('meta[name="description"]').content="\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0430\u043A\u0443\u043B\u044C\u0442\u0435\u0442, \u043A\u0443\u0440\u0441 \u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0434\u043B\u044F \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0438 \u043A \u044D\u043A\u0437\u0430\u043C\u0435\u043D\u0430\u043C \u0413\u0413\u041D\u0422\u0423."}else{let n=await de(t.courseId);if(e!==ee)return;oe(t.courseId,n,ue(t.courseId),t.path),se(!r),ae(),i("#footer").hidden=r==="exam"||r==="quiz"&&!!s,document.body.classList.toggle("quiz-active",i("#footer").hidden),r?r==="lectures"?we(t.query.get("q")||""):r==="lecture"?Le(s):r==="quiz"&&!s?Se():r==="quiz"?Z(s):r==="exam"?Z("all",!0):r==="flashcards"?je(s||"all"):r==="progress"?Ie():r==="practice"&&t.courseId==="os"?Te():r==="scheduling"&&t.courseId==="os"?Ee():T():be(),document.title=r==="lecture"&&M(s)?`${M(s).title} \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`:`${S().title} \u2014 \u0413\u0413\u041D\u0422\u0423 \xB7 \u042D\u043A\u0437\u0430\u043C\u0435\u043D\u044B`,document.querySelector('meta[name="description"]').content=n.description}window.scrollTo(0,0),i("#main").focus({preventScroll:!0})}catch(n){if(e!==ee)return;console.error("Course rendering failed",n),i("#main").innerHTML=a`<div class="container empty-state page">
      <h1>Не удалось загрузить материалы</h1>
      <p>Проверь подключение и попробуй ещё раз.</p>
      <button class="button primary" id="reload-course">Повторить загрузку</button>
    </div>`,i("#reload-course").onclick=te}finally{e===ee&&i("#main").removeAttribute("aria-busy")}}function Fe(){document.addEventListener("click",e=>{if(e.target.closest(".skip-link")){e.preventDefault(),i("#main").focus({preventScroll:!0}),i("#main").scrollIntoView();return}let t=e.target.closest("[data-save]");if(t){let r=t.dataset.save;l.saved=l.saved.includes(r)?l.saved.filter(s=>s!==r):[...l.saved,r],C(),t.classList.toggle("is-saved",l.saved.includes(r)),t.setAttribute("aria-pressed",l.saved.includes(r)),I(l.saved.includes(r)?"\u041B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430":"\u041B\u0435\u043A\u0446\u0438\u044F \u0443\u0431\u0440\u0430\u043D\u0430 \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E")}})}Fe();window.addEventListener("hashchange",te);te();
