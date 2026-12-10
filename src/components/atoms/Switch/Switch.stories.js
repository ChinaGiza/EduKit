import { createSwitch } from './Switch.js';
import './Switch.css';

export default {
  title: 'Atoms/Switch',
  component: createSwitch,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Переключатель немедленно применяемой настройки." } } },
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
  render: (args) => createSwitch(args),
};

export const Default = { args: {
  "label": "Напоминания об уроках",
  "checked": true,
  "disabled": false
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выключен","args":{"checked":false}},{"name":"Включен","args":{"checked":true}},{"name":"Неактивен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSwitch(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Выключен","args":{"checked":false}},{"name":"Включен","args":{"checked":true}},{"name":"Отключен","args":{"checked":false,"disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSwitch(args));
      group.append(item);
    }
    return group;
  },
};
