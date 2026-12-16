(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`https://bauval.org`,t=`https://abscloud.org/1/d72f3fddaee2f6ce6a982ca1c467c4db`,n=`${e}/21/1f9d17503219073c8503247d8589db43`,r=`container-1f9d17503219073c8503247d8589db43`,i=`${e}/14/2d87868027239001262173826fa2197e`,a=`https://araplhn.org/4/7f5e5731ca40999902193ee46eedbf61`,o=new Set([`thechoicervoicer.me`,`www.thechoicervoicer.me`]),s=new Set([`/`,`/games/`,`/zh/`,`/zh/games/`]),c=[{slot:`728x90`,key:`1f406d46940a7c58b37d598138ffddd8`,width:728,height:90},{slot:`468x60`,key:`fe1350520f72731b199637f4072e2bc5`,width:468,height:60},{slot:`320x50`,key:`86fd5f8de8c01b63f7f2275b35f715f3`,width:320,height:50},{slot:`300x250`,key:`6ca0eb7cef4d6ffeffb5931635074db2`,width:300,height:250},{slot:`160x300`,key:`2312b4e46c622f1b1d134abf40c6a6c0`,width:160,height:300},{slot:`160x600`,key:`daf294790afe605ba6ae1c824cadfca5`,width:160,height:600}];function l(e,t,n,r=!1){if(document.querySelector(`script[data-adsterra-slot="${n}"]`))return;let i=document.createElement(`script`);i.src=t,i.async=r,i.dataset.cfasync=`false`,i.dataset.adsterraSlot=n,e.append(i)}function u(e){return e.endsWith(`/`)?e:`${e}/`}function d(e,t){return`<figure class="ad-showcase__banner" data-adsterra-banner="${e}" hidden>
    <figcaption class="ad-showcase__label">${t}</figcaption>
  </figure>`}function f(t,n){let r=()=>{for(let r of c){let i=t.querySelector(`[data-adsterra-banner="${r.slot}"]`);if(!i?.parentElement||(i.hidden=r.width>i.parentElement.clientWidth,i.hidden||i.querySelector(`iframe`)))continue;i.style.width=`${r.width}px`;let a=document.createElement(`iframe`);a.title=`${n} ${r.slot}`,a.width=String(r.width),a.height=String(r.height),a.loading=`eager`,a.referrerPolicy=`strict-origin-when-cross-origin`,a.dataset.adsterraSlot=`banner-${r.slot}`;let o={key:r.key,format:`iframe`,height:r.height,width:r.width,params:{}};a.srcdoc=`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden}iframe{display:block;border:0}</style></head><body><script>window.atOptions=${JSON.stringify(o)};<\/script><script data-cfasync="false" src="${e}/22/${r.key}"><\/script></body></html>`,i.append(a)}};if(r(),typeof ResizeObserver<`u`){let e=new ResizeObserver(r);t.querySelectorAll(`[data-adsterra-banner-group]`).forEach(t=>e.observe(t))}else window.addEventListener(`resize`,r)}function p(){if(document.querySelector(`[data-adsterra-display-ads]`))return;let e=document.documentElement.lang.toLowerCase().startsWith(`zh`),t=e?`广告`:`Advertisement`,i=document.createElement(`section`);i.className=`ad-showcase`,i.dataset.adsterraDisplayAds=``,i.setAttribute(`aria-label`,e?`赞助广告`:`Sponsored advertising`),i.innerHTML=`
    <div class="ad-showcase__inner">
      <div class="ad-showcase__heading">
        <div>
          <p class="eyebrow">${e?`赞助内容`:`Sponsored`}</p>
          <h2>${e?`合作广告`:`Partner offers`}</h2>
        </div>
        <p>${e?`广告收入用于支持本站的免费语音游戏与内容维护。`:`Advertising helps keep the browser game and its guides free to use.`}</p>
      </div>
      <div class="ad-showcase__banner-strip" data-adsterra-banner-group>
        ${d(`728x90`,t)}
        ${d(`468x60`,t)}
        ${d(`320x50`,t)}
      </div>
      <div class="ad-showcase__grid">
        <div class="ad-showcase__content">
          <div class="ad-showcase__native" data-adsterra-native>
            <p class="ad-showcase__label">${e?`原生广告`:`Native advertisement`}</p>
            <div id="${r}"></div>
          </div>
          <div class="ad-showcase__cards" data-adsterra-banner-group>
            ${d(`300x250`,t)}
            ${d(`160x300`,t)}
          </div>
        </div>
        <div class="ad-showcase__rail" data-adsterra-banner-group>
          ${d(`160x600`,t)}
        </div>
      </div>
      <div class="ad-showcase__smart-link">
        <p>${e?`以下链接将打开第三方广告页面。`:`The following link opens a third-party advertising page.`}</p>
        <a href="${a}" target="_blank" rel="sponsored nofollow noopener" data-adsterra-smart-link>
          ${e?`查看赞助优惠 ↗`:`View sponsor offer ↗`}
        </a>
      </div>
    </div>
  `;let o=document.querySelector(`.site-footer`);o?o.before(i):document.body.append(i);let s=i.querySelector(`[data-adsterra-native]`);if(s){let e=document.createElement(`script`);e.async=!0,e.dataset.cfasync=`false`,e.dataset.adsterraSlot=`native-banner`,e.src=n,s.insertBefore(e,s.querySelector(`#${r}`))}f(i,t)}function m(){o.has(window.location.hostname)&&(l(document.head,t,`popunder`),s.has(u(window.location.pathname))&&p(),l(document.body,i,`social-bar`))}var h=`G-4SMXSDGLW2`,g=`the-choicer-voicer:analytics-consent`,_=new Set([`thechoicervoicer.me`,`www.thechoicervoicer.me`]);function v(){try{let e=window.localStorage.getItem(g);return e===`granted`||e===`denied`?e:null}catch{return null}}function y(e){try{window.localStorage.setItem(g,e)}catch{}}function b(e){y(e),window.gtag?.(`consent`,`update`,{analytics_storage:e,ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`})}function x(){if(v()||document.querySelector(`[data-analytics-consent]`))return;let e=document.documentElement.lang.toLowerCase().startsWith(`zh`),t=e?`/zh/privacy/`:`/privacy/`,n=document.createElement(`aside`);n.className=`analytics-consent`,n.dataset.analyticsConsent=``,n.setAttribute(`role`,`region`),n.setAttribute(`aria-label`,e?`分析数据设置`:`Analytics settings`),n.innerHTML=`
    <p>${e?`是否允许匿名使用数据帮助我们改进游戏？我们不会发送录音、玩家姓名或你输入的内容。<a href="${t}">隐私说明</a>`:`Allow anonymous usage data to help improve the game? We never send recordings, player names, or text you enter. <a href="${t}">Privacy details</a>`}</p>
    <div class="analytics-consent__actions">
      <button type="button" class="analytics-consent__button analytics-consent__button--secondary" data-analytics-choice="denied">${e?`拒绝匿名分析`:`Decline`}</button>
      <button type="button" class="analytics-consent__button" data-analytics-choice="granted">${e?`允许匿名分析`:`Allow analytics`}</button>
    </div>
  `,n.querySelectorAll(`[data-analytics-choice]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.analyticsChoice===`granted`?`granted`:`denied`;b(t),t===`granted`&&C(`analytics_consent_updated`,{status:t}),n.remove()})}),document.body.append(n)}function S(){if(!/^G-[A-Z0-9]+$/.test(h)||!_.has(window.location.hostname))return;let e=v();window.dataLayer=window.dataLayer||[],window.gtag=function(...e){window.dataLayer?.push(arguments)},window.gtag(`consent`,`default`,{analytics_storage:e??`denied`,ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`,wait_for_update:500}),window.gtag(`js`,new Date),window.gtag(`config`,h,{send_page_view:!0,anonymize_ip:!0});let t=document.createElement(`script`);t.async=!0,t.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(h)}`,t.dataset.ga4MeasurementId=h,document.head.append(t),x()}function C(e,t={}){let n={event:e,...t};window.dispatchEvent(new CustomEvent(`mimicmic:event`,{detail:n})),window.gtag?.(`event`,e,t)}S(),m(),document.querySelectorAll(`[data-current-year]`).forEach(e=>{e.textContent=String(new Date().getFullYear())}),document.querySelectorAll(`[data-track-link]`).forEach(e=>{e.addEventListener(`click`,()=>{C(`guide_link_clicked`,{destination:e.dataset.trackLink})})}),document.querySelectorAll(`[data-language-choice]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.languageChoice??`en`;try{window.localStorage.setItem(`preferred-language`,t)}catch{}C(`language_switch`,{language:t})})}),document.querySelectorAll(`[data-reset-analytics-consent]`).forEach(e=>{e.addEventListener(`click`,()=>{try{window.localStorage.removeItem(g)}catch{}window.location.reload()})});export{C as t};