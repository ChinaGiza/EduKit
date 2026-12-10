import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`search-bar`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Molecules/Search Bar`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Поиск по курсам, урокам и материалам.`}}},argTypes:{placeholder:{control:`text`},value:{control:`text`},buttonLabel:{control:`text`}},render:e=>r(e)},o={args:{placeholder:`Найти урок или курс`,buttonLabel:`Найти`}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Курсы`,args:{placeholder:`Поиск по курсам`}},{name:`Материалы`,args:{placeholder:`Название материала`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Пустой поиск`,args:{placeholder:`Найти урок или курс`}},{name:`С запросом`,args:{placeholder:`Найти урок или курс`,value:`Линейные уравнения`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "placeholder": "Найти урок или курс",
  "buttonLabel": "Найти"
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Курсы","args":{"placeholder":"Поиск по курсам"}},{"name":"Материалы","args":{"placeholder":"Название материала"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSearchBar(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Пустой поиск","args":{"placeholder":"Найти урок или курс"}},{"name":"С запросом","args":{"placeholder":"Найти урок или курс","value":"Линейные уравнения"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSearchBar(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};