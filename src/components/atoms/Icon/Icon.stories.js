import { createIcon } from './Icon.js';
import './Icon.css';

export default {
  title: 'Atoms/Icon',
  component: createIcon,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Набор простых SVG-иконок учебного интерфейса." } } },
  argTypes: {
  "name": {
    "control": "select",
    "options": [
      "book",
      "search",
      "check",
      "arrow-right",
      "clock",
      "user"
    ]
  },
  "size": {
    "control": "select",
    "options": [
      16,
      20,
      24,
      32
    ]
  }
},
  render: (args) => createIcon(args),
};

export const Default = { args: {
  "name": "book",
  "size": 20
} };

export const Variants = {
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
};

export const States = {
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
};
