import { createButton } from './Button.js';
import './Button.css';

export default {
  title: 'Atoms/Button',
  component: createButton,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Основное действие интерфейса." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "variant": {
    "control": "select",
    "options": [
      "primary",
      "secondary",
      "ghost",
      "danger"
    ]
  },
  "size": {
    "control": "select",
    "options": [
      "sm",
      "md",
      "lg"
    ]
  },
  "disabled": {
    "control": "boolean"
  }
},
  render: (args) => createButton(args),
};

export const Default = { args: {
  "label": "Продолжить",
  "variant": "primary",
  "size": "md",
  "disabled": false
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Primary","args":{"label":"Продолжить","variant":"primary"}},{"name":"Secondary","args":{"label":"Подробнее","variant":"secondary"}},{"name":"Ghost","args":{"label":"Отмена","variant":"ghost"}},{"name":"Danger","args":{"label":"Удалить","variant":"danger"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createButton(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"label":"Записаться","variant":"primary"}},{"name":"Наведение","args":{"label":"Записаться","variant":"primary","hover":true}},{"name":"В фокусе","args":{"label":"Записаться","variant":"primary","focus":true}},{"name":"Отключено","args":{"label":"Записаться","variant":"primary","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createButton(args));
      group.append(item);
    }
    return group;
  },
};

export const Sizes = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const size of ['sm', 'md', 'lg']) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = size.toUpperCase();
      item.append(title, createButton({ label: 'Продолжить', variant: 'primary', size }));
      group.append(item);
    }
    return group;
  },
};
