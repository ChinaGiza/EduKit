import { createFormField } from './FormField.js';
import './FormField.css';

export default {
  title: 'Molecules/Form Field',
  component: createFormField,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Метка, поле, пояснение и сообщение об ошибке." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "placeholder": {
    "control": "text"
  },
  "helper": {
    "control": "text"
  },
  "required": {
    "control": "boolean"
  },
  "error": {
    "control": "text"
  }
},
  render: (args) => createFormField(args),
};

export const Default = { args: {
  "label": "Название курса",
  "placeholder": "Введите название",
  "helper": "До 60 символов",
  "required": true
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Обычное","args":{"label":"Электронная почта","type":"email","placeholder":"name@example.com","helper":"Пришлём подтверждение"}},{"name":"Обязательное","args":{"label":"Название курса","required":true,"placeholder":"Введите название"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFormField(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"С подсказкой","args":{"label":"Название курса","helper":"До 60 символов"}},{"name":"В фокусе","args":{"label":"Название курса","placeholder":"Начните вводить","focus":true}},{"name":"С ошибкой","args":{"label":"Электронная почта","error":"Введите корректный адрес"}},{"name":"Отключено","args":{"label":"Код курса","disabled":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFormField(args));
      group.append(item);
    }
    return group;
  },
};
