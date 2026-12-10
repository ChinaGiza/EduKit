import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`radio`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Radio`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Переключатель одного значения в группе.`}}},argTypes:{label:{control:`text`},checked:{control:`boolean`},disabled:{control:`boolean`}},render:e=>r(e)},o={args:{label:`Видео-урок`,name:`lesson-format`,checked:!0,disabled:!1}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Видео-урок`,args:{checked:!0}},{name:`Текстовый урок`,args:{checked:!1}},{name:`Неактивен`,args:{checked:!1,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Выбран`,args:{checked:!0}},{name:`Не выбран`,args:{checked:!1}},{name:`Отключен`,args:{checked:!1,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Видео-урок",
  "name": "lesson-format",
  "checked": true,
  "disabled": false
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Видео-урок","args":{"checked":true}},{"name":"Текстовый урок","args":{"checked":false}},{"name":"Неактивен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createRadio(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выбран","args":{"checked":true}},{"name":"Не выбран","args":{"checked":false}},{"name":"Отключен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createRadio(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};