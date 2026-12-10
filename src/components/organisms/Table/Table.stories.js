import { createTable } from './Table.js';
import './Table.css';

export default {
  title: 'Organisms/Table',
  component: createTable,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Структурированные данные об успеваемости и заданиях." } } },
  argTypes: {
  "caption": {
    "control": "text"
  },
  "empty": {
    "control": "boolean"
  }
},
  render: (args) => createTable(args),
};

export const Default = { args: {
  "caption": "Последние задания"
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Задания","args":{"caption":"Последние задания"}},{"name":"Ученики","args":{"caption":"Группа 8А"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTable(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычная таблица","args":{"caption":"Последние задания"}},{"name":"Пустое состояние","args":{"caption":"Новые задания появятся здесь.","empty":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTable(args));
      group.append(item);
    }
    return group;
  },
};
