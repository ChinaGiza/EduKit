import { createTabs } from './Tabs.js';
import './Tabs.css';

export default {
  title: 'Molecules/Tabs',
  component: createTabs,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Переключает связанные разделы без потери контекста." } } },
  argTypes: {
  "active": {
    "control": "number",
    "min": 0,
    "max": 2
  },
  "items": {
    "control": "object"
  }
},
  render: (args) => createTabs(args),
};

export const Default = { args: {
  "items": [
    "Обзор",
    "Программа",
    "Отзывы"
  ],
  "active": 0
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обзор","args":{"active":0}},{"name":"Программа","args":{"active":1}},{"name":"Отзывы","args":{"active":2}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTabs(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Первый раздел","args":{"active":0}},{"name":"Второй раздел","args":{"active":1}},{"name":"Третий раздел","args":{"active":2}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTabs(args));
      group.append(item);
    }
    return group;
  },
};
