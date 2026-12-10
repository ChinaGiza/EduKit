import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`button`,e)})))()}var a,o,s,c,l,u;function d(){return(d=e((()=>{i(),a={title:`Atoms/Button`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Основное действие интерфейса.`}}},argTypes:{label:{control:`text`},variant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`danger`]},size:{control:`select`,options:[`sm`,`md`,`lg`]},disabled:{control:`boolean`}},render:e=>r(e)},o={args:{label:`Продолжить`,variant:`primary`,size:`md`,disabled:!1}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Primary`,args:{label:`Продолжить`,variant:`primary`}},{name:`Secondary`,args:{label:`Подробнее`,variant:`secondary`}},{name:`Ghost`,args:{label:`Отмена`,variant:`ghost`}},{name:`Danger`,args:{label:`Удалить`,variant:`danger`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Обычное`,args:{label:`Записаться`,variant:`primary`}},{name:`Наведение`,args:{label:`Записаться`,variant:`primary`,hover:!0}},{name:`В фокусе`,args:{label:`Записаться`,variant:`primary`,focus:!0}},{name:`Отключено`,args:{label:`Записаться`,variant:`primary`,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let t of[`sm`,`md`,`lg`]){let n=document.createElement(`div`);n.className=`story-variant`;let i=document.createElement(`span`);i.className=`story-variant__label`,i.textContent=t.toUpperCase(),n.append(i,r({label:`Продолжить`,variant:`primary`,size:t})),e.append(n)}return e}},u=[`Default`,`Variants`,`States`,`Sizes`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Продолжить",
  "variant": "primary",
  "size": "md",
  "disabled": false
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Primary","args":{"label":"Продолжить","variant":"primary"}},{"name":"Secondary","args":{"label":"Подробнее","variant":"secondary"}},{"name":"Ghost","args":{"label":"Отмена","variant":"ghost"}},{"name":"Danger","args":{"label":"Удалить","variant":"danger"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createButton(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"label":"Записаться","variant":"primary"}},{"name":"Наведение","args":{"label":"Записаться","variant":"primary","hover":true}},{"name":"В фокусе","args":{"label":"Записаться","variant":"primary","focus":true}},{"name":"Отключено","args":{"label":"Записаться","variant":"primary","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createButton(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const size of ['sm', 'md', 'lg']) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = size.toUpperCase();
      item.append(title, createButton({ label: 'Продолжить', variant: 'primary', size }));
      group.append(item);
    }
    return group;
  },
}`,...l.parameters?.docs?.source}}}})))()}d();export{o as Default,l as Sizes,c as States,s as Variants,u as __namedExportsOrder,a as default};