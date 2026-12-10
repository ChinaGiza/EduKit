import '../src/styles/tokens.css';
import '../src/styles/tokens.dark.css';
import '../src/styles/global.css';
import '../src/styles/components.css';
import '../src/styles/documentation.css';

export const globalTypes = {
  theme: {
    name: 'Theme',
    description: 'Цветовая тема EduKit',
    defaultValue: 'light',
    toolbar: {
      icon: 'paintbrush',
      items: [
        { value: 'light', title: 'Светлая' },
        { value: 'dark', title: 'Тёмная' },
      ],
    },
  },
};

export const decorators = [
  (story, context) => {
    document.documentElement.setAttribute(
      'data-theme', 
      context.globals.theme || 'light');
    return story();
  },
];

export default {
  parameters: {
    controls: { expanded: true },
    backgrounds: { disable: true },
    layout: 'centered',
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
};
