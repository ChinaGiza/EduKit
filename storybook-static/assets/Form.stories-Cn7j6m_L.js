import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`form`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Organisms/Form`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Форма записи на курс с понятной валидацией.`}}},argTypes:{title:{control:`text`},submitLabel:{control:`text`},loading:{control:`boolean`}},render:e=>r(e)},o={args:{title:`Запись на курс`,submitLabel:`Отправить заявку`}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Студент`,args:{title:`Запись на курс`,submitLabel:`Отправить заявку`}},{name:`Обратная связь`,args:{title:`Задать вопрос`,submitLabel:`Отправить`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Готова к заполнению`,args:{title:`Запись на курс`}},{name:`Отправка`,args:{title:`Заявка отправляется…`,loading:!0}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "title": "Запись на курс",
  "submitLabel": "Отправить заявку"
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Студент","args":{"title":"Запись на курс","submitLabel":"Отправить заявку"}},{"name":"Обратная связь","args":{"title":"Задать вопрос","submitLabel":"Отправить"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createForm(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Готова к заполнению","args":{"title":"Запись на курс"}},{"name":"Отправка","args":{"title":"Заявка отправляется…","loading":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createForm(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};