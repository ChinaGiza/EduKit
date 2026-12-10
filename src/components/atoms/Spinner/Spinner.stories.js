import { createSpinner } from './Spinner.js';
import './Spinner.css';

export default {
  title: 'Atoms/Spinner',
  component: createSpinner,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Индикатор короткой загрузки." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "size": {
    "control": "select",
    "options": [
      "sm",
      "md",
      "lg"
    ]
  }
},
  render: (args) => createSpinner(args),
};

export const Default = { args: {
  "label": "Загружаем урок",
  "size": "md"
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Маленький","args":{"size":"sm"}},{"name":"Средний","args":{"size":"md"}},{"name":"Большой","args":{"size":"lg"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSpinner(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Загружаем урок","args":{"size":"md"}},{"name":"Сохраняем ответ","args":{"size":"sm"}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createSpinner(args));
      group.append(item);
    }
    return group;
  },
};
