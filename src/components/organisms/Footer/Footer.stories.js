import { createFooter } from './Footer.js';
import './Footer.css';

export default {
  title: 'Organisms/Footer',
  component: createFooter,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: "Навигация, помощь и юридическая информация." } } },
  argTypes: {
  "brand": {
    "control": "text"
  },
  "year": {
    "control": "number"
  }
},
  render: (args) => createFooter(args),
};

export const Default = { args: {
  "brand": "edukit",
  "year": 2026
} };

export const Variants = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Текущий год","args":{"year":2026}},{"name":"Архивный макет","args":{"year":2025}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFooter(args));
      group.append(item);
    }
    return group;
  },
};

export const States = {
  render: () => {
    const group = document.createElement('div');
    group.className = 'story-variant-grid';
    for (const { name, args } of [{"name":"Основной","args":{"brand":"edukit","year":2026}},{"name":"Служебный","args":{"brand":"Школа+","year":2026}}]) {
      const item = document.createElement('div');
      item.className = 'story-variant';
      const title = document.createElement('span');
      title.className = 'story-variant__label';
      title.textContent = name;
      item.append(title, createFooter(args));
      group.append(item);
    }
    return group;
  },
};
