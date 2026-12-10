import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`input`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Input`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Поле ввода для коротких значений.`}}},argTypes:{type:{control:`select`,options:[`text`,`email`,`password`]},placeholder:{control:`text`},value:{control:`text`},disabled:{control:`boolean`}},render:e=>r(e)},o={args:{type:`text`,placeholder:`Например, алгебра`,value:``,disabled:!1}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Text`,args:{type:`text`}},{name:`Email`,args:{type:`email`,placeholder:`name@example.com`}},{name:`Password`,args:{type:`password`,value:`study2026`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Обычное`,args:{type:`text`,placeholder:`Введите ответ`}},{name:`В фокусе`,args:{type:`text`,placeholder:`Введите ответ`,focus:!0}},{name:`Ошибка`,args:{type:`text`,placeholder:`Введите ответ`,error:!0}},{name:`Отключено`,args:{type:`text`,placeholder:`Введите ответ`,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "type": "text",
  "placeholder": "Например, алгебра",
  "value": "",
  "disabled": false
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Text","args":{"type":"text"}},{"name":"Email","args":{"type":"email","placeholder":"name@example.com"}},{"name":"Password","args":{"type":"password","value":"study2026"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createInput(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"type":"text","placeholder":"Введите ответ"}},{"name":"В фокусе","args":{"type":"text","placeholder":"Введите ответ","focus":true}},{"name":"Ошибка","args":{"type":"text","placeholder":"Введите ответ","error":true}},{"name":"Отключено","args":{"type":"text","placeholder":"Введите ответ","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createInput(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};