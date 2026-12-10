import { createHeader } from './Header.js';
import './Header.css';

export default {
  title: 'Organisms/Header',
  component: createHeader,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Шапка учебного кабинета с навигацией и профилем." } } },
  argTypes: {
  "brand": {
    "control": "text"
  },
  "active": {
    "control": "text"
  },
  "user": {
    "control": "text"
  }
},
  render: (args) => createHeader(args),
};

export const Default = { args: {
  "brand": "edukit",
  "active": "Мои курсы",
  "user": "Алина"
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Студент","args":{"active":"Мои курсы","user":"Алина"}},{"name":"Преподаватель","args":{"active":"Ученики","user":"Илья"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createHeader(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Курсы","args":{"active":"Мои курсы"}},{"name":"Расписание","args":{"active":"Расписание"}},{"name":"Задания","args":{"active":"Задания"}},{"name":"Ученики","args":{"active":"Ученики"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createHeader(args));
      group.append(item);
    }
    return group;
  },
};
