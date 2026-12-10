import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`checkbox`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Checkbox`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Флажок для независимого выбора.`}}},argTypes:{label:{control:`text`},checked:{control:`boolean`},disabled:{control:`boolean`}},render:e=>r(e)},o={args:{label:`Сохранить ответ`,checked:!1,disabled:!1}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Не выбран`,args:{checked:!1}},{name:`Выбран`,args:{checked:!0}},{name:`Неактивен`,args:{disabled:!0}},{name:`Выбран и неактивен`,args:{checked:!0,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Обычное`,args:{checked:!1}},{name:`Выбран`,args:{checked:!0}},{name:`Отключено`,args:{disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Сохранить ответ",
  "checked": false,
  "disabled": false
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Не выбран","args":{"checked":false}},{"name":"Выбран","args":{"checked":true}},{"name":"Неактивен","args":{"disabled":true}},{"name":"Выбран и неактивен","args":{"checked":true,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCheckbox(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"checked":false}},{"name":"Выбран","args":{"checked":true}},{"name":"Отключено","args":{"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCheckbox(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};