import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`card`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Organisms/Card`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Карточка курса, статьи или профиля ученика.`}}},argTypes:{category:{control:`text`},title:{control:`text`},text:{control:`text`},actionLabel:{control:`text`},progress:{control:`number`,min:0,max:100}},render:e=>r(e)},o={args:{category:`Курс · 8 уроков`,title:`Математика без страха`,text:`Разберём дроби, уравнения и логику на простых примерах.`,actionLabel:`Продолжить`,progress:62}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Курс`,args:{category:`Курс · 8 уроков`,title:`Математика без страха`,actionLabel:`Продолжить`,progress:62}},{name:`Статья`,args:{category:`Статья · 6 минут`,title:`Как выстроить план подготовки`,actionLabel:`Читать`,progress:0}},{name:`Ученик`,args:{category:`Ученик · 8 класс`,title:`Алина Морозова`,actionLabel:`Открыть профиль`,progress:82}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Новый`,args:{progress:0}},{name:`В процессе`,args:{progress:62}},{name:`Завершён`,args:{progress:100}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "category": "Курс · 8 уроков",
  "title": "Математика без страха",
  "text": "Разберём дроби, уравнения и логику на простых примерах.",
  "actionLabel": "Продолжить",
  "progress": 62
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Курс","args":{"category":"Курс · 8 уроков","title":"Математика без страха","actionLabel":"Продолжить","progress":62}},{"name":"Статья","args":{"category":"Статья · 6 минут","title":"Как выстроить план подготовки","actionLabel":"Читать","progress":0}},{"name":"Ученик","args":{"category":"Ученик · 8 класс","title":"Алина Морозова","actionLabel":"Открыть профиль","progress":82}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCard(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Новый","args":{"progress":0}},{"name":"В процессе","args":{"progress":62}},{"name":"Завершён","args":{"progress":100}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCard(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};