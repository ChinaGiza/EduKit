import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./render-component-BpzKGQRl.js";var r;function i(){return(i=e((()=>{n(),r=(e={})=>t(`icon`,e)})))()}var a,o,s,c,l;function u(){return(u=e((()=>{i(),a={title:`Atoms/Icon`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Набор простых SVG-иконок учебного интерфейса.`}}},argTypes:{name:{control:`select`,options:[`book`,`search`,`check`,`arrow-right`,`clock`,`user`]},size:{control:`select`,options:[16,20,24,32]}},render:e=>r(e)},o={args:{name:`book`,size:20}},s={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`Книга`,args:{name:`book`}},{name:`Поиск`,args:{name:`search`}},{name:`Галочка`,args:{name:`check`}},{name:`Стрелка`,args:{name:`arrow-right`}},{name:`Часы`,args:{name:`clock`}},{name:`Профиль`,args:{name:`user`}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},c={render:()=>{let e=document.createElement(`div`);e.className=`story-variant-grid`;for(let{name:t,args:n}of[{name:`16 px`,args:{size:16}},{name:`20 px`,args:{size:20}},{name:`24 px`,args:{size:24}}]){let i=document.createElement(`div`);i.className=`story-variant`;let a=document.createElement(`span`);a.className=`story-variant__label`,a.textContent=t,i.append(a,r(n)),e.append(i)}return e}},l=[`Default`,`Variants`,`States`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: {
  "name": "book",
  "size": 20
} }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Книга","args":{"name":"book"}},{"name":"Поиск","args":{"name":"search"}},{"name":"Галочка","args":{"name":"check"}},{"name":"Стрелка","args":{"name":"arrow-right"}},{"name":"Часы","args":{"name":"clock"}},{"name":"Профиль","args":{"name":"user"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createIcon(args));
      group.append(item);
    }
    return group;
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"16 px","args":{"size":16}},{"name":"20 px","args":{"size":20}},{"name":"24 px","args":{"size":24}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createIcon(args));
      group.append(item);
    }
    return group;
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as States,s as Variants,l as __namedExportsOrder,a as default};