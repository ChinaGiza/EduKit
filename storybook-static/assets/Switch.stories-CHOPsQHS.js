import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`switch`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Switch`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Переключатель немедленно применяемой настройки.`}}},argTypes:{label:{control:`text`},checked:{control:`boolean`},disabled:{control:`boolean`}},render:e=>r(e)},o={args:{label:`Напоминания об уроках`,checked:!0,disabled:!1}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Выключен`,args:{checked:!1}},{name:`Включен`,args:{checked:!0}},{name:`Неактивен`,args:{checked:!1,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Выключен`,args:{checked:!1}},{name:`Включен`,args:{checked:!0}},{name:`Отключен`,args:{checked:!1,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Напоминания об уроках",
  "checked": true,
  "disabled": false
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выключен","args":{"checked":false}},{"name":"Включен","args":{"checked":true}},{"name":"Неактивен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSwitch(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выключен","args":{"checked":false}},{"name":"Включен","args":{"checked":true}},{"name":"Отключен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSwitch(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};