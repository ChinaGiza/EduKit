import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`pagination`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Molecules/Pagination`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Навигация по страницам результатов.`}}},argTypes:{current:{control:`number`,min:1},total:{control:`number`,min:1}},render:e=>r(e)},o={args:{current:2,total:5}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Первая страница`,args:{current:1,total:5}},{name:`Средняя страница`,args:{current:3,total:7}},{name:`Последняя страница`,args:{current:5,total:5}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Первая`,args:{current:1,total:5}},{name:`В середине`,args:{current:3,total:7}},{name:`Последняя`,args:{current:5,total:5}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "current": 2,
  "total": 5
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Первая страница","args":{"current":1,"total":5}},{"name":"Средняя страница","args":{"current":3,"total":7}},{"name":"Последняя страница","args":{"current":5,"total":5}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createPagination(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Первая","args":{"current":1,"total":5}},{"name":"В середине","args":{"current":3,"total":7}},{"name":"Последняя","args":{"current":5,"total":5}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createPagination(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};