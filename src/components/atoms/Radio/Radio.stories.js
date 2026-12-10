import { createRadio } from './Radio.js';
import './Radio.css';

export default {
  title: 'Atoms/Radio',
  component: createRadio,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Переключатель одного значения в группе." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "checked": {
    "control": "boolean"
  },
  "disabled": {
    "control": "boolean"
  }
},
  render: (args) => createRadio(args),
};

export const Default = { args: {
  "label": "Видео-урок",
  "name": "lesson-format",
  "checked": true,
  "disabled": false
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Видео-урок","args":{"checked":true}},{"name":"Текстовый урок","args":{"checked":false}},{"name":"Неактивен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createRadio(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выбран","args":{"checked":true}},{"name":"Не выбран","args":{"checked":false}},{"name":"Отключен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createRadio(args));
      group.append(item);
    }
    return group;
  },
};
