import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`modal`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Organisms/Modal`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Диалог подтверждения с фокусом на важном решении.`}}},argTypes:{title:{control:`text`},text:{control:`text`},confirmLabel:{control:`text`},cancelLabel:{control:`text`},open:{control:`boolean`}},render:e=>r(e)},o={args:{title:`Завершить урок?`,text:`Ответы сохранятся, а урок появится в разделе «Завершённые».`,confirmLabel:`Завершить`,cancelLabel:`Вернуться`}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Подтверждение`,args:{title:`Завершить урок?`,confirmLabel:`Завершить`}},{name:`Предупреждение`,args:{title:`Отменить попытку?`,text:`Текущий ответ не будет сохранён.`,confirmLabel:`Отменить попытку`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Открыто`,args:{open:!0}},{name:`Закрыто`,args:{open:!1}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "title": "Завершить урок?",
  "text": "Ответы сохранятся, а урок появится в разделе «Завершённые».",
  "confirmLabel": "Завершить",
  "cancelLabel": "Вернуться"
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Подтверждение","args":{"title":"Завершить урок?","confirmLabel":"Завершить"}},{"name":"Предупреждение","args":{"title":"Отменить попытку?","text":"Текущий ответ не будет сохранён.","confirmLabel":"Отменить попытку"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createModal(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Открыто","args":{"open":true}},{"name":"Закрыто","args":{"open":false}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createModal(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};