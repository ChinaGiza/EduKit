import { createModal } from './Modal.js';
import './Modal.css';

export default {
  title: 'Organisms/Modal',
  component: createModal,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Диалог подтверждения с фокусом на важном решении." } } },
  argTypes: {
  "title": {
    "control": "text"
  },
  "text": {
    "control": "text"
  },
  "confirmLabel": {
    "control": "text"
  },
  "cancelLabel": {
    "control": "text"
  },
  "open": {
    "control": "boolean"
  }
},
  render: (args) => createModal(args),
};

export const Default = { args: {
  "title": "Завершить урок?",
  "text": "Ответы сохранятся, а урок появится в разделе «Завершённые».",
  "confirmLabel": "Завершить",
  "cancelLabel": "Вернуться"
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Подтверждение","args":{"title":"Завершить урок?","confirmLabel":"Завершить"}},{"name":"Предупреждение","args":{"title":"Отменить попытку?","text":"Текущий ответ не будет сохранён.","confirmLabel":"Отменить попытку"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createModal(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Открыто","args":{"open":true}},{"name":"Закрыто","args":{"open":false}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createModal(args));
      group.append(item);
    }
    return group;
  },
};
