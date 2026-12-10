import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`badge`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Badge`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Короткая метка статуса или категории.`}}},argTypes:{label:{control:`text`},variant:{control:`select`,options:[`info`,`success`,`warning`,`error`]}},render:e=>r(e)},o={args:{label:`Новый урок`,variant:`info`}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Для чтения`,args:{variant:`info`}},{name:`Завершено`,args:{variant:`success`}},{name:`В процессе`,args:{variant:`warning`}},{name:`Просрочено`,args:{variant:`error`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Информация`,args:{variant:`info`}},{name:`Успех`,args:{variant:`success`}},{name:`Предупреждение`,args:{variant:`warning`}},{name:`Ошибка`,args:{variant:`error`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "label": "Новый урок",
  "variant": "info"
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Для чтения","args":{"variant":"info"}},{"name":"Завершено","args":{"variant":"success"}},{"name":"В процессе","args":{"variant":"warning"}},{"name":"Просрочено","args":{"variant":"error"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createBadge(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Информация","args":{"variant":"info"}},{"name":"Успех","args":{"variant":"success"}},{"name":"Предупреждение","args":{"variant":"warning"}},{"name":"Ошибка","args":{"variant":"error"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createBadge(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};