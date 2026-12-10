import { createAvatar } from './Avatar.js';
import './Avatar.css';

export default {
  title: 'Atoms/Avatar',
  component: createAvatar,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Идентификатор ученика или преподавателя." } } },
  argTypes: {
  "name": {
    "control": "text"
  },
  "size": {
    "control": "select",
    "options": [
      "sm",
      "md",
      "lg"
    ]
  },
  "online": {
    "control": "boolean"
  }
},
  render: (args) => createAvatar(args),
};

export const Default = { args: {
  "name": "Алина Морозова",
  "size": "md",
  "online": true
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Большой","args":{"size":"lg","name":"Алина Морозова"}},{"name":"Средний","args":{"size":"md","name":"Илья Соколов"}},{"name":"Маленький","args":{"size":"sm","name":"Нина Волкова"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createAvatar(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"В сети","args":{"online":true}},{"name":"Не в сети","args":{"online":false}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createAvatar(args));
      group.append(item);
    }
    return group;
  },
};
