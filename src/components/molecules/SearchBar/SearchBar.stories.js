import { createSearchBar } from './SearchBar.js';
import './SearchBar.css';

export default {
  title: 'Molecules/Search Bar',
  component: createSearchBar,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Поиск по курсам, урокам и материалам." } } },
  argTypes: {
  "placeholder": {
    "control": "text"
  },
  "value": {
    "control": "text"
  },
  "buttonLabel": {
    "control": "text"
  }
},
  render: (args) => createSearchBar(args),
};

export const Default = { args: {
  "placeholder": "Найти урок или курс",
  "buttonLabel": "Найти"
} };

export const Variants = {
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
};

export const States = {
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
};
