import{h as f,i as b,P as m,A as g,X as h,y}from"./vendor-DJOxbeJ3.js";const s=f.bind(b);function u(...t){return t.filter(Boolean).join(" ")}function D({variant:t="default",size:a="m",class:e,children:i,...l}){return s`<button type="button" class=${u("ui-button",e)} data-variant=${t} data-size=${a} ...${l}>${i}</button>`}function F({options:t,value:a,onChange:e,tone:i="plain",label:l,class:n}){return s`
    <div class=${u("ui-segmented",n)} role="radiogroup" aria-label=${l} data-tone=${i}>
      ${t.map(r=>s`
        <button type="button" role="radio" aria-checked=${r.value===a} disabled=${r.disabled}
          onClick=${()=>r.value!==a&&e&&e(r.value)}>${r.label}</button>
      `)}
    </div>`}function L({checked:t,onChange:a,label:e,disabled:i,class:l}){return s`
    <button type="button" role="switch" class=${u("ui-toggle",l)} aria-checked=${!!t} aria-label=${e} disabled=${i}
      onClick=${()=>a&&a(!t)}><i></i></button>`}function A({label:t,hint:a,error:e,children:i,class:l}){const n=m(),r=Array.isArray(i)?i[0]:i;return s`
    <div class=${u("ui-field",l)} data-invalid=${!!e}>
      <label for=${n}>${t}</label>
      ${typeof r=="function"?r(n):r}
      ${e?s`<small class="ui-field-error">${e}</small>`:a?s`<small>${a}</small>`:null}
    </div>`}function k({value:t,onInput:a,class:e,...i}){return s`<input class=${u("ui-input",e)} type="text" value=${t} onInput=${l=>a&&a(l.target.value)} ...${i} />`}const o={type:"text",class:"ui-secret",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:!1,"data-1p-ignore":!0,"data-lpignore":"true","data-bwignore":!0,"data-form-type":"other"};function B({class:t,...a}){return s`<${k} ...${a} ...${{...o,class:u(o.class,t)}} />`}function I({value:t,onInput:a,unit:e,class:i,...l}){return s`
    <span class=${u("ui-input ui-input-unit",i)}>
      <input type="text" inputmode="decimal" value=${t} onInput=${n=>a&&a(n.target.value)} ...${l} />
      ${e?s`<i>${e}</i>`:null}
    </span>`}function R({value:t,onChange:a,options:e,class:i,...l}){return s`
    <select class=${u("ui-input ui-select",i)} value=${t} onChange=${n=>a&&a(n.target.value)} ...${l}>
      ${e.map(n=>s`<option value=${n.value} selected=${n.value===t}>${n.label}</option>`)}
    </select>`}function w({tone:t="ok",pulse:a}){return s`<span class="ui-dot" data-tone=${t} data-pulse=${!!a}></span>`}function j({tone:t,pulse:a,children:e,class:i,...l}){return s`<span class=${u("ui-chip",i)} ...${l}>${t?s`<${w} tone=${t} pulse=${a} />`:null}${e}</span>`}function x({title:t,actions:a,children:e,class:i,...l}){return s`
    <section class=${u("ui-card",i)} ...${l}>
      ${t||a?s`<header><h3>${t}</h3>${a?s`<div class="ui-card-actions">${a}</div>`:null}</header>`:null}
      ${e}
    </section>`}function z({title:t,detail:a,children:e}){return s`
    <div class="ui-row">
      <div class="ui-row-text"><b>${t}</b>${a?s`<span>${a}</span>`:null}</div>
      <div class="ui-row-control">${e}</div>
    </div>`}function C({label:t,value:a,unit:e}){return s`<div class="ui-stat"><small>${t}</small><span><b>${a}</b>${e?s`<i>${e}</i>`:null}</span></div>`}function N({items:t}){return s`<dl class="ui-facts">${t.map(([a,e])=>s`<dt>${a}</dt><dd>${e}</dd>`)}</dl>`}function K({tabs:t,value:a,onChange:e,class:i}){return s`
    <div class=${u("ui-tabs",i)} role="tablist">
      ${t.map(l=>s`
        <button type="button" role="tab" aria-selected=${l.value===a} onClick=${()=>e&&e(l.value)}>${l.label}</button>
      `)}
    </div>`}function d({open:t,onClose:a,firm:e,kind:i,side:l,label:n,children:r,class:v}){return g(()=>{if(!t)return;const c=p=>{p.key==="Escape"&&a&&a()};return document.addEventListener("keydown",c),()=>document.removeEventListener("keydown",c)},[t,a]),t?h(s`
    <div class="ui-scrim" onClick=${c=>{!e&&c.target===c.currentTarget&&a&&a()}}>
      <div class=${u("ui-"+i,v)} data-side=${l} role="dialog" aria-modal="true" aria-label=${n}>
        ${i==="sheet"?s`<div class="ui-sheet-grab" onClick=${a}></div>`:null}
        ${r}
      </div>
    </div>`,document.body):null}function O({title:t,actions:a,children:e,...i}){return s`
    <${d} kind="dialog" label=${t} ...${i}>
      ${t?s`<h3>${t}</h3>`:null}
      <div class="ui-dialog-body">${e}</div>
      ${a?s`<div class="ui-dialog-actions">${a}</div>`:null}
    <//>`}function P(t){return s`<${d} kind="sheet" ...${t} />`}function X({side:t="left",...a}){return s`<${d} kind="drawer" side=${t} ...${a} />`}const $=y([]);let T=1;function q(t,a="ok"){const e=T++;$.value=[...$.value,{id:e,text:t,kind:a}],setTimeout(()=>{$.value=$.value.filter(i=>i.id!==e)},a==="error"?6e3:2500)}function G(){return s`<div class="ui-toasts" aria-live="polite">${$.value.map(t=>s`<div key=${t.id} class="ui-toast" data-kind=${t.kind}>${t.text}</div>`)}</div>`}function S({items:t}){return s`<span class="ui-legend">${t.map(a=>s`<span><i style=${{background:a.color}} data-dashed=${!!a.dashed}></i>${a.label}</span>`)}</span>`}function H({title:t,legend:a,actions:e,children:i,class:l}){return s`
    <${x} class=${u("ui-chart-frame",l)} title=${s`${t}${a?s`<${S} items=${a} />`:null}`} actions=${e}>
      <div class="ui-chart-plot">${i}</div>
    <//>`}export{D as B,j as C,w as D,A as F,S as L,I as N,z as R,F as S,L as T,C as a,x as b,N as c,K as d,H as e,P as f,X as g,s as h,G as i,k as j,R as k,u as l,O as m,o as n,B as o,q as t};
