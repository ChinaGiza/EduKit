import { createCheckbox } from './Checkbox.js';
import './Checkbox.css';

export default {
  title: 'Atoms/Checkbox',
  component: createCheckbox,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Флажок для независимого выбора." } } },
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
  render: (args) => createCheckbox(args),
};

export const Default = { args: {
  "label": "Сохранить ответ",
  "checked": false,
  "disabled": false
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Не выбран","args":{"checked":false}},{"name":"Выбран","args":{"checked":true}},{"name":"Неактивен","args":{"disabled":true}},{"name":"Выбран и неактивен","args":{"checked":true,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCheckbox(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"checked":false}},{"name":"Выбран","args":{"checked":true}},{"name":"Отключено","args":{"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCheckbox(args));
      group.append(item);
    }
    return group;
  },
};
