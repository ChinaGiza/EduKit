import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`tooltip`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Molecules/Tooltip`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Короткое пояснение при наведении или фокусе.`}}},argTypes:{label:{control:`text`},text:{control:`text`},show:{control:`boolean`}},render:e=>r(e)},o={args:{label:`Баллы`,text:`За каждый верный ответ начисляется 1 балл.`}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Баллы`,args:{text:`За каждый верный ответ начисляется 1 балл.`}},{name:`Прогресс`,args:{text:`Прогресс сохраняется автоматически.`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Наведение или фокус`,args:{text:`Прогресс сохраняется автоматически.`,show:!0}},{name:`Скрытая подсказка`,args:{text:`Прогресс сохраняется автоматически.`,show:!1}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Баллы",
  "text": "За каждый верный ответ начисляется 1 балл."
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Баллы","args":{"text":"За каждый верный ответ начисляется 1 балл."}},{"name":"Прогресс","args":{"text":"Прогресс сохраняется автоматически."}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTooltip(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Наведение или фокус","args":{"text":"Прогресс сохраняется автоматически.","show":true}},{"name":"Скрытая подсказка","args":{"text":"Прогресс сохраняется автоматически.","show":false}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTooltip(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};