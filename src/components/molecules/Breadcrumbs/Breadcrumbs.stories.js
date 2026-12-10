import { createBreadcrumbs } from './Breadcrumbs.js';
import './Breadcrumbs.css';

export default {
  title: 'Molecules/Breadcrumbs',
  component: createBreadcrumbs,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Показывает путь от раздела до текущей страницы." } } },
  argTypes: {
  "items": {
    "control": "object"
  }
},
  render: (args) => createBreadcrumbs(args),
};

export const Default = { args: {
  "items": [
    "Курсы",
    "Математика",
    "Алгебра"
  ]
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Короткий путь","args":{"items":["Курсы","Математика"]}},{"name":"Длинный путь","args":{"items":["Курсы","Математика","Алгебра","Урок 4"]}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createBreadcrumbs(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Раздел курса","args":{"items":["Мои курсы","История"]}},{"name":"Страница урока","args":{"items":["Курсы","Алгебра","Урок 4"]}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createBreadcrumbs(args));
      group.append(item);
    }
    return group;
  },
};
