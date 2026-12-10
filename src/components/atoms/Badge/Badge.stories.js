import { createBadge } from './Badge.js';
import './Badge.css';

export default {
  title: 'Atoms/Badge',
  component: createBadge,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Короткая метка статуса или категории." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "variant": {
    "control": "select",
    "options": [
      "info",
      "success",
      "warning",
      "error"
    ]
  }
},
  render: (args) => createBadge(args),
};

export const Default = { args: {
  "label": "Новый урок",
  "variant": "info"
} };

export const Variants = {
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
};

export const States = {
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
};
