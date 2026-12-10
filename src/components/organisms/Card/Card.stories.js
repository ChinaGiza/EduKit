import { createCard } from './Card.js';
import './Card.css';

export default {
  title: 'Organisms/Card',
  component: createCard,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Карточка курса, статьи или профиля ученика." } } },
  argTypes: {
  "category": {
    "control": "text"
  },
  "title": {
    "control": "text"
  },
  "text": {
    "control": "text"
  },
  "actionLabel": {
    "control": "text"
  },
  "progress": {
    "control": "number",
    "min": 0,
    "max": 100
  }
},
  render: (args) => createCard(args),
};

export const Default = { args: {
  "category": "Курс · 8 уроков",
  "title": "Математика без страха",
  "text": "Разберём дроби, уравнения и логику на простых примерах.",
  "actionLabel": "Продолжить",
  "progress": 62
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Курс","args":{"category":"Курс · 8 уроков","title":"Математика без страха","actionLabel":"Продолжить","progress":62}},{"name":"Статья","args":{"category":"Статья · 6 минут","title":"Как выстроить план подготовки","actionLabel":"Читать","progress":0}},{"name":"Ученик","args":{"category":"Ученик · 8 класс","title":"Алина Морозова","actionLabel":"Открыть профиль","progress":82}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCard(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Новый","args":{"progress":0}},{"name":"В процессе","args":{"progress":62}},{"name":"Завершён","args":{"progress":100}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createCard(args));
      group.append(item);
    }
    return group;
  },
};
