import{h as p,e as b,P as f,A as m,X as h,y}from"./vendor-DlHuHX-F.js";const i=p.bind(b);function u(...t){return t.filter(Boolean).join(" ")}function S({variant:t="default",size:a="m",class:s,children:l,...e}){return i`<button type="button" class=${u("ui-button",s)} data-variant=${t} data-size=${a} ...${e}>${l}</button>`}function D({options:t,value:a,onChange:s,tone:l="plain",label:e,class:n}){return i`
    <div class=${u("ui-segmented",n)} role="radiogroup" aria-label=${e} data-tone=${l}>
      ${t.map($=>i`
        <button type="button" role="radio" aria-checked=${$.value===a} disabled=${$.disabled}
          onClick=${()=>$.value!==a&&s&&s($.value)}>${$.label}</button>
      `)}
    </div>`}function F({checked:t,onChange:a,label:s,disabled:l,class:e}){return i`
    <button type="button" role="switch" class=${u("ui-toggle",e)} aria-checked=${!!t} aria-label=${s} disabled=${l}
      onClick=${()=>a&&a(!t)}><i></i></button>`}function L({label:t,hint:a,error:s,children:l,class:e}){const n=f(),$=Array.isArray(l)?l[0]:l;return i`
    <div class=${u("ui-field",e)} data-invalid=${!!s}>
      <label for=${n}>${t}</label>
      ${typeof $=="function"?$(n):$}
      ${s?i`<small class="ui-field-error">${s}</small>`:a?i`<small>${a}</small>`:null}
    </div>`}function A({value:t,onInput:a,class:s,...l}){return i`<input class=${u("ui-input",s)} type="text" value=${t} onInput=${e=>a&&a(e.target.value)} ...${l} />`}function B({value:t,onInput:a,unit:s,class:l,...e}){return i`
    <span class=${u("ui-input ui-input-unit",l)}>
      <input type="text" inputmode="decimal" value=${t} onInput=${n=>a&&a(n.target.value)} ...${e} />
      ${s?i`<i>${s}</i>`:null}
    </span>`}function E({value:t,onChange:a,options:s,class:l,...e}){return i`
    <select class=${u("ui-input ui-select",l)} value=${t} onChange=${n=>a&&a(n.target.value)} ...${e}>
      ${s.map(n=>i`<option value=${n.value} selected=${n.value===t}>${n.label}</option>`)}
    </select>`}function g({tone:t="ok",pulse:a}){return i`<span class="ui-dot" data-tone=${t} data-pulse=${!!a}></span>`}function j({tone:t,pulse:a,children:s,class:l,...e}){return i`<span class=${u("ui-chip",l)} ...${e}>${t?i`<${g} tone=${t} pulse=${a} />`:null}${s}</span>`}function k({title:t,actions:a,children:s,class:l,...e}){return i`
    <section class=${u("ui-card",l)} ...${e}>
      ${t||a?i`<header><h3>${t}</h3>${a?i`<div class="ui-card-actions">${a}</div>`:null}</header>`:null}
      ${s}
    </section>`}function I({title:t,detail:a,children:s}){return i`
    <div class="ui-row">
      <div class="ui-row-text"><b>${t}</b>${a?i`<span>${a}</span>`:null}</div>
      <div class="ui-row-control">${s}</div>
    </div>`}function N({label:t,value:a,unit:s}){return i`<div class="ui-stat"><small>${t}</small><span><b>${a}</b>${s?i`<i>${s}</i>`:null}</span></div>`}function R({items:t}){return i`<dl class="ui-facts">${t.map(([a,s])=>i`<dt>${a}</dt><dd>${s}</dd>`)}</dl>`}function z({tabs:t,value:a,onChange:s,class:l}){return i`
    <div class=${u("ui-tabs",l)} role="tablist">
      ${t.map(e=>i`
        <button type="button" role="tab" aria-selected=${e.value===a} onClick=${()=>s&&s(e.value)}>${e.label}</button>
      `)}
    </div>`}function c({open:t,onClose:a,firm:s,kind:l,side:e,label:n,children:$,class:o}){return m(()=>{if(!t)return;const r=v=>{v.key==="Escape"&&a&&a()};return document.addEventListener("keydown",r),()=>document.removeEventListener("keydown",r)},[t,a]),t?h(i`
    <div class="ui-scrim" onClick=${r=>{!s&&r.target===r.currentTarget&&a&&a()}}>
      <div class=${u("ui-"+l,o)} data-side=${e} role="dialog" aria-modal="true" aria-label=${n}>
        ${l==="sheet"?i`<div class="ui-sheet-grab" onClick=${a}></div>`:null}
        ${$}
      </div>
    </div>`,document.body):null}function C({title:t,actions:a,children:s,...l}){return i`
    <${c} kind="dialog" label=${t} ...${l}>
      ${t?i`<h3>${t}</h3>`:null}
      <div class="ui-dialog-body">${s}</div>
      ${a?i`<div class="ui-dialog-actions">${a}</div>`:null}
    <//>`}function K(t){return i`<${c} kind="sheet" ...${t} />`}function O({side:t="left",...a}){return i`<${c} kind="drawer" side=${t} ...${a} />`}const d=y([]);let w=1;function P(t,a="ok"){const s=w++;d.value=[...d.value,{id:s,text:t,kind:a}],setTimeout(()=>{d.value=d.value.filter(l=>l.id!==s)},a==="error"?6e3:2500)}function X(){return i`<div class="ui-toasts" aria-live="polite">${d.value.map(t=>i`<div key=${t.id} class="ui-toast" data-kind=${t.kind}>${t.text}</div>`)}</div>`}function x({items:t}){return i`<span class="ui-legend">${t.map(a=>i`<span><i style=${{background:a.color}} data-dashed=${!!a.dashed}></i>${a.label}</span>`)}</span>`}function q({title:t,legend:a,actions:s,children:l,class:e}){return i`
    <${k} class=${u("ui-chart-frame",e)} title=${i`${t}${a?i`<${x} items=${a} />`:null}`} actions=${s}>
      <div class="ui-chart-plot">${l}</div>
    <//>`}export{S as B,j as C,g as D,L as F,x as L,B as N,I as R,D as S,F as T,N as a,k as b,R as c,z as d,q as e,K as f,O as g,i as h,X as i,A as j,E as k,u as l,C as m,P as t};
