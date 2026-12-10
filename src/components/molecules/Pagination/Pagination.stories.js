import { createPagination } from './Pagination.js';
import './Pagination.css';

export default {
  title: 'Molecules/Pagination',
  component: createPagination,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Навигация по страницам результатов." } } },
  argTypes: {
  "current": {
    "control": "number",
    "min": 1
  },
  "total": {
    "control": "number",
    "min": 1
  }
},
  render: (args) => createPagination(args),
};

export const Default = { args: {
  "current": 2,
  "total": 5
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Первая страница","args":{"current":1,"total":5}},{"name":"Средняя страница","args":{"current":3,"total":7}},{"name":"Последняя страница","args":{"current":5,"total":5}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createPagination(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Первая","args":{"current":1,"total":5}},{"name":"В середине","args":{"current":3,"total":7}},{"name":"Последняя","args":{"current":5,"total":5}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createPagination(args));
      group.append(item);
    }
    return group;
  },
};
