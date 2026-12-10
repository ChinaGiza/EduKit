import { createInput } from './Input.js';
import './Input.css';

export default {
  title: 'Atoms/Input',
  component: createInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Поле ввода для коротких значений." } } },
  argTypes: {
  "type": {
    "control": "select",
    "options": [
      "text",
      "email",
      "password"
    ]
  },
  "placeholder": {
    "control": "text"
  },
  "value": {
    "control": "text"
  },
  "disabled": {
    "control": "boolean"
  }
},
  render: (args) => createInput(args),
};

export const Default = { args: {
  "type": "text",
  "placeholder": "Например, алгебра",
  "value": "",
  "disabled": false
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Text","args":{"type":"text"}},{"name":"Email","args":{"type":"email","placeholder":"name@example.com"}},{"name":"Password","args":{"type":"password","value":"study2026"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createInput(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"type":"text","placeholder":"Введите ответ"}},{"name":"В фокусе","args":{"type":"text","placeholder":"Введите ответ","focus":true}},{"name":"Ошибка","args":{"type":"text","placeholder":"Введите ответ","error":true}},{"name":"Отключено","args":{"type":"text","placeholder":"Введите ответ","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createInput(args));
      group.append(item);
    }
    return group;
  },
};
