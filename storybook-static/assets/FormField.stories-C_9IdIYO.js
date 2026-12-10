import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`form-field`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Molecules/Form Field`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Метка, поле, пояснение и сообщение об ошибке.`}}},argTypes:{label:{control:`text`},placeholder:{control:`text`},helper:{control:`text`},required:{control:`boolean`},error:{control:`text`}},render:e=>r(e)},o={args:{label:`Название курса`,placeholder:`Введите название`,helper:`До 60 символов`,required:!0}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Обычное`,args:{label:`Электронная почта`,type:`email`,placeholder:`name@example.com`,helper:`Пришлём подтверждение`}},{name:`Обязательное`,args:{label:`Название курса`,required:!0,placeholder:`Введите название`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`С подсказкой`,args:{label:`Название курса`,helper:`До 60 символов`}},{name:`В фокусе`,args:{label:`Название курса`,placeholder:`Начните вводить`,focus:!0}},{name:`С ошибкой`,args:{label:`Электронная почта`,error:`Введите корректный адрес`}},{name:`Отключено`,args:{label:`Код курса`,disabled:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Название курса",
  "placeholder": "Введите название",
  "helper": "До 60 символов",
  "required": true
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"label":"Электронная почта","type":"email","placeholder":"name@example.com","helper":"Пришлём подтверждение"}},{"name":"Обязательное","args":{"label":"Название курса","required":true,"placeholder":"Введите название"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFormField(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"С подсказкой","args":{"label":"Название курса","helper":"До 60 символов"}},{"name":"В фокусе","args":{"label":"Название курса","placeholder":"Начните вводить","focus":true}},{"name":"С ошибкой","args":{"label":"Электронная почта","error":"Введите корректный адрес"}},{"name":"Отключено","args":{"label":"Код курса","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFormField(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};