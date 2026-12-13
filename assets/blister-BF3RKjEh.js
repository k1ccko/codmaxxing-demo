function e(e){e.classList.add(`shards`);let t=t=>e.querySelector(t),n=t(`.pieces`),r=t(`.points`),i=t(`.arcs`),a=i.getAttribute(`d`).match(/M[^M]+/g).map(e=>{let t=i.cloneNode(!1);return t.setAttribute(`d`,e),t});i.replaceWith(...a);let o=t(`.guides g path`),s=o.getAttribute(`d`).split(`M`)[2];r.children[0].setAttribute(`cy`,`280`),r.children[2].setAttribute(`cy`,`546`),new ResizeObserver(()=>{let n=e.getBoundingClientRect();if(!n.width)return;let i=t(`.reviews`).getBoundingClientRect(),a=(i.left+i.width/2-n.left)*t(`.scene`).viewBox.baseVal.width/n.width,c=(86-a)*72/84;o.setAttribute(`d`,[`M86 317.5 ${a} ${317.5-c}V280`,`M${s}`,`M86 507.5 ${a} ${507.5+c}V546`].join(``)),r.children[0].setAttribute(`cx`,a),r.children[2].setAttribute(`cx`,a)}).observe(e);let c=[],l;function u(e){clearTimeout(l);for(let e of c)e.classList.remove(`lit`);c=e;for(let e of c)e.classList.add(`lit`)}[`reviews`,`instruction`,`contact`,`purchase`].forEach((e,i)=>{let o=t(`.blister-menu .`+e);if(!o)return;if(o.matches(`.reviews, .contact`)){let t=document.createElement(`button`);t.type=`button`,t.className=e,t.textContent=o.firstChild.textContent,t.setAttribute(`aria-disabled`,`true`),o.replaceWith(t),o=t}let s=o.querySelector(`span[aria-hidden]`);s&&(s.innerHTML=`<svg width="14" height="14" viewBox="0 0 14 14" fill="none"
        stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 7h12M8 2l5 5-5 5"/>
      </svg>`);let d=n.children[i],f=d.cloneNode(!1);f.setAttribute(`class`,`shard-hit`),f.style.transform=getComputedStyle(d).getPropertyValue(`--split`);let p=document.createElementNS(f.namespaceURI,`circle`);p.setAttribute(`r`,`120`),f.append(p),n.after(f),f.addEventListener(`click`,()=>o.click());let m=[o,d,a[i],r.children[i]],h=()=>{c===m&&u([])};o.addEventListener(`focus`,()=>{o.matches(`:focus-visible`)&&u(m)}),o.addEventListener(`blur`,h);for(let e of[f,o]){e.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&u(m)});let t;e.addEventListener(`pointerdown`,()=>{t=performance.now(),u(m)}),e.addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&c===m&&(l=setTimeout(h,Math.max(0,165-(performance.now()-t))))}),e.addEventListener(`pointercancel`,h),e.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&h()})}})}function t(e){if(matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return;let t=new IntersectionObserver(n=>{for(let r of n){if(!r.isIntersecting)continue;let n=r.target,i=()=>{n.classList.remove(`waiting`,`entering`),t.unobserve(n)};e.scrollTop>0&&r.intersectionRatio>=.5?i():n.classList.replace(`waiting`,`entering`)&&(n.addEventListener(`animationend`,i,{once:!0}),n.addEventListener(`animationcancel`,i,{once:!0}))}},{root:e,threshold:[0,.5]});for(let n of e.querySelectorAll(`section:not(:first-child)`))n.classList.add(`waiting`),t.observe(n)}function n(e,n,r){let i=n.querySelectorAll(`.direction`),a=e.querySelector(`.instruction`);n.className=`roadmap`,n.setAttribute(`aria-labelledby`,`roadmap-title`),a.querySelector(`small`).id=`roadmap-title`,n.innerHTML=`
    <nav>
      <button type="button" class="roadmap-back"><span aria-hidden="true">←</span>назад</button>
      <b>codmaxxing</b>
    </nav>
    <article></article>
    <button type="button" class="roadmap-buy" disabled>купить <span aria-hidden="true">↗</span></button>
  `,r||n.querySelector(`.roadmap-buy`).remove();let o=n.querySelector(`article`);for(let e of i){let[t,n]=e.querySelector(`.direction-toggle`).textContent.split(` — `),[r,i]=t.split(`// `),a=document.createElement(`section`),s=document.createElement(`div`);s.innerHTML=`<h2><small></small></h2><h3></h3>`,a.append(s),a.querySelector(`small`).textContent=r.trim()+` //`,a.querySelector(`h2`).append(` `+i),a.querySelector(`h3`).textContent=n,s.append(...e.querySelectorAll(`.description p`)),o.append(a)}t(n);function s(){location.hash===`#inside`?(e.classList.contains(`opened`)||(e.classList.add(`opened`),e.querySelector(`.open-pack`).hidden=!0,e.querySelector(`.blister-menu`).inert=!1),n.showModal(),n.scrollTop=0):n.close()}function c(){history.state?.fromShards?history.back():(history.replaceState(null,``,location.pathname+location.search),s())}a.addEventListener(`click`,()=>{history.pushState({fromShards:!0},``,`#inside`),s()}),n.querySelector(`.roadmap-back`).addEventListener(`click`,c),n.addEventListener(`cancel`,e=>{e.preventDefault(),c()}),window.addEventListener(`popstate`,s),s()}var r={duration:105,easing:`ease-in`},i={delay:125,duration:220,easing:`ease-out`},a={delay:375,duration:340,easing:`ease-in-out`},o={delay:865,duration:85,easing:`ease-in`},s={delay:975,duration:185,easing:`ease-out`},c={delay:1205,duration:170,easing:`ease-out`};function l(e){let t=e.querySelector(`.pack-caption`),n=t.querySelector(`.pack-count`);t.classList.add(`counting`);let r=performance.now(),i=0;function a(){e.disabled||e.hidden||(i++,n.textContent=`[`+String(i).padStart(3,`0`)+`]`,i===100?setTimeout(()=>t.classList.remove(`counting`),80):setTimeout(a,r+(i+1)*20-performance.now()))}setTimeout(a,20)}async function u(e){let t=t=>e.querySelector(t),n=t(`.open-pack`),l=t(`.blister-menu`),u=n.matches(`:focus-visible`);if(n.disabled=!0,!matchMedia(`(prefers-reduced-motion: reduce)`).matches){let e=[];function u(t,n,r){e.push(t.animate(n,{...r,fill:`forwards`}))}let d=t(`.pack`),f=t(`.tablet`),p=t(`.pieces`),m=`translateY(4px) scale(.966)`,h=`translate(1px, -55px) scale(.35)`;u(n,{opacity:[1,0]},r),u(d,{transform:[`none`,m]},r),u(d,{transform:[m,`translateY(8px) scale(1)`]},i),u(t(`.socket`),{opacity:[0,1]},i),u(f,{opacity:[0,1,1],transform:[`translate(1px, -35px) scale(.264)`,h]},i),u(d,{opacity:[1,0]},a),u(f,{transform:[h,`translate(0, 0) scale(1)`]},a),u(f,{opacity:[1,0]},o),u(p,{opacity:[0,1]},{delay:o.delay,duration:1});for(let e of p.children){let t=getComputedStyle(e).getPropertyValue(`--crack`).trim(),n=getComputedStyle(e).getPropertyValue(`--split`).trim();u(e,{transform:[`none`,t]},o),u(e,{transform:[t,n]},s)}for(let e of[t(`.guides`),l])u(e,{opacity:[0,1]},c);await Promise.allSettled(e.map(e=>e.finished));for(let t of e)t.cancel()}e.classList.add(`opened`),n.hidden=!0,l.inert=!1,u&&t(`.instruction`).focus()}function d(t,r){let i=t.querySelectorAll(`.intro, .directions, .signature`);t.innerHTML=`<div class="stage">\r
  <svg class="scene" viewBox="0 0 390 828" aria-hidden="true">\r
    <defs>\r
      <image id="cm" href="/codmaxxing-demo/images/cmx-pill.jpg" x="-200" y="-200" width="400" height="400"/>\r
      <clipPath id="round"><circle r="120"/></clipPath>\r
      <!-- Each pair of fragments shares the same uneven edge. -->\r
      <clipPath id="nw"><path d="M-128 -128H0V-116l-1 4 2 3 -1 4 2 6 -1 4 1 4 -3 6 -1 7 1 4 -2 6 1 3 -2 6 1 5 4 7 1 7 -2 6 1 6 -2 4 -1 5 1 4 -1 4 -2 3 1 5L0 0 -7 -1 -12 -3 -20 0 -24 -1 -30 2 -40 3 -45 2 -50 3 -60 -2 -68 -4 -75 -3 -84 0 -88 0 -92 3 -99 2 -103 3 -110 1 -117 2 -128 0Z"/></clipPath>\r
      <clipPath id="ne"><path d="M0 -128V-116l-1 4 2 3 -1 4 2 6 -1 4 1 4 -3 6 -1 7 1 4 -2 6 1 3 -2 6 1 5 4 7 1 7 -2 6 1 6 -2 4 -1 5 1 4 -1 4 -2 3 1 5L0 0 7 1 13 -2 18 -1 25 -3 30 -1 38 -3 44 -1 50 0 55 -1 63 1 70 0 78 2 84 2 89 4 95 3 98 4 104 1 109 2 115 -1 128 0V-128Z"/></clipPath>\r
      <clipPath id="sw"><path d="M-128 128V0L-117 2 -110 1 -103 3 -99 2 -92 3 -88 0 -84 0 -75 -3 -68 -4 -60 -2 -50 3 -45 2 -40 3 -30 2 -24 -1 -20 0 -12 -3 -7 -1 0 0 -2 8 -5 14 -6 22 -4 26 -6 33 -5 36 -7 41 -3 47 -1 52 -2 56 1 60 0 67 -2 75 -1 81 1 87 -2 93 -1 99 -2 105 0 110 0 128Z"/></clipPath>\r
      <clipPath id="se"><path d="M128 128V0L115 -1 109 2 104 1 98 4 95 3 89 4 84 2 78 2 70 0 63 1 55 -1 50 0 44 -1 38 -3 30 -1 25 -3 18 -1 13 -2 7 1 0 0 -2 8 -5 14 -6 22 -4 26 -6 33 -5 36 -7 41 -3 47 -1 52 -2 56 1 60 0 67 -2 75 -1 81 1 87 -2 93 -1 99 -2 105 0 110 0 128Z"/></clipPath>\r
    </defs>\r
\r
    <g transform="translate(195 414)">\r
      <g class="pack">\r
        <image href="/codmaxxing-demo/images/cmx-blister.png" x="-187" y="-125" width="374" height="250"/>\r
        <circle class="socket" cx="1" cy="-41" r="32" fill="#222" stroke="#525252" stroke-width="2"/>\r
      </g>\r
      <g class="tablet" clip-path="url(#round)"><use href="#cm"/></g>\r
      <g class="pieces">\r
        <g class="piece" clip-path="url(#nw)"><use href="#cm"/></g>\r
        <g class="piece" clip-path="url(#ne)"><use href="#cm"/></g>\r
        <g class="piece" clip-path="url(#sw)"><use href="#cm"/></g>\r
        <g class="piece" clip-path="url(#se)"><use href="#cm"/></g>\r
      </g>\r
    </g>\r
\r
    <g class="guides" fill="none" stroke="#adadad" stroke-width=".65">\r
      <path class="arcs" stroke="white" stroke-width="1.25" stroke-linecap="round"\r
            d="M61 360Q80 311 123 288M266 288Q311 312 329 360M61 466Q80 513 123 538M266 538Q311 511 329 466"/>\r
      <g stroke-width=".75">\r
        <path d="M86 317.5 61 296V263M304.25 318 327 298.1V280M86 507.5 56 533.3V563"/>\r
        <path class="purchase" d="M304.25 507.5 330 530V542"/>\r
      </g>\r
      <g class="points" fill="white" stroke="none">\r
        <circle cx="61" cy="263" r="2.25"/>\r
        <circle cx="327" cy="280" r="2.25"/>\r
        <circle cx="56" cy="563" r="2.25"/>\r
        <circle class="purchase" cx="330" cy="542" r="2.25"/>\r
      </g>\r
    </g>\r
  </svg>\r
\r
  <button type="button" class="open-pack">\r
    <span class="pack-caption">\r
      <span class="pack-count" aria-hidden="true">[000]</span>\r
      <span class="pack-hint">нажми, чтобы открыть</span>\r
    </span>\r
  </button>\r
  <div class="blister-menu" inert>\r
    <header>\r
      <p class="community">closed community</p>\r
      <h1>codmaxxing</h1>\r
      <p class="plan">гайд на айти, 1800 ₽/мес</p>\r
    </header>\r
    <button type="button" class="instruction" aria-haspopup="dialog">\r
      <strong>инструкция<span aria-hidden="true">→</span></strong>\r
      <small>что внутри подписки</small>\r
    </button>\r
    <span class="reviews">отзывы<span aria-hidden="true">↗</span></span>\r
    <span class="contact">связь<span aria-hidden="true">↗</span></span>\r
    <button type="button" class="purchase" aria-disabled="true">купить</button>\r
  </div>\r
</div>\r
<dialog aria-labelledby="guide-title">\r
  <form method="dialog"><button aria-label="закрыть">×</button></form>\r
</dialog>\r
`;let a=t.querySelector(`dialog`);a.append(...i),a.querySelector(`h2`).id=`guide-title`,r||t.querySelectorAll(`.purchase`).forEach(e=>e.remove());let o=t.querySelector(`.stage`),s=o.querySelector(`button.purchase`);s&&(s.addEventListener(`pointerdown`,e=>{e.button===0&&(s.setPointerCapture(e.pointerId),s.classList.add(`pressed`))}),s.addEventListener(`lostpointercapture`,()=>s.classList.remove(`pressed`)));let c=o.querySelector(`.open-pack`);c.addEventListener(`click`,()=>u(o),{once:!0}),new URLSearchParams(location.search).get(`menu`)===`shards`?(e(o),n(o,a,r)):o.querySelector(`.instruction`).addEventListener(`click`,()=>a.showModal()),t.className=`blister`,c.hidden||l(c)}export{d as showBlister};