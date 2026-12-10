import { createForm } from './Form.js';
import './Form.css';

export default {
  title: 'Organisms/Form',
  component: createForm,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Форма записи на курс с понятной валидацией." } } },
  argTypes: {
  "title": {
    "control": "text"
  },
  "submitLabel": {
    "control": "text"
  },
  "loading": {
    "control": "boolean"
  }
},
  render: (args) => createForm(args),
};

export const Default = { args: {
  "title": "Запись на курс",
  "submitLabel": "Отправить заявку"
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Студент","args":{"title":"Запись на курс","submitLabel":"Отправить заявку"}},{"name":"Обратная связь","args":{"title":"Задать вопрос","submitLabel":"Отправить"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createForm(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Готова к заполнению","args":{"title":"Запись на курс"}},{"name":"Отправка","args":{"title":"Заявка отправляется…","loading":true}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createForm(args));
      group.append(item);
    }
    return group;
  },
};
