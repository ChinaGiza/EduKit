import { createTooltip } from './Tooltip.js';
import './Tooltip.css';

export default {
  title: 'Molecules/Tooltip',
  component: createTooltip,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Короткое пояснение при наведении или фокусе." } } },
  argTypes: {
  "label": {
    "control": "text"
  },
  "text": {
    "control": "text"
  },
  "show": {
    "control": "boolean"
  }
},
  render: (args) => createTooltip(args),
};

export const Default = { args: {
  "label": "Баллы",
  "text": "За каждый верный ответ начисляется 1 балл."
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Баллы","args":{"text":"За каждый верный ответ начисляется 1 балл."}},{"name":"Прогресс","args":{"text":"Прогресс сохраняется автоматически."}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTooltip(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Наведение или фокус","args":{"text":"Прогресс сохраняется автоматически.","show":true}},{"name":"Скрытая подсказка","args":{"text":"Прогресс сохраняется автоматически.","show":false}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createTooltip(args));
      group.append(item);
    }
    return group;
  },
};
