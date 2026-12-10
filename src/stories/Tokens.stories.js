import primitiveColors from '../../tokens/colors.json';
import lightColors from '../../tokens/themes/light.json';
import darkColors from '../../tokens/themes/dark.json';
import typography from '../../tokens/typography.json';
import generatedCss from '../styles/tokens.css?raw';

const palettes = [
  { title: 'Бренд', tokens: [['blue-50', 'var(--color-primitive-blue-50)'], ['blue-100', 'var(--color-primitive-blue-100)'], ['blue-500', 'var(--color-primitive-blue-500)'], ['blue-600', 'var(--color-primitive-blue-600)'], ['blue-700', 'var(--color-primitive-blue-700)']] },
  { title: 'Статусы', tokens: [['Информация', 'var(--color-semantic-status-info)'], ['Успех', 'var(--color-semantic-status-success)'], ['Предупреждение', 'var(--color-semantic-status-warning)'], ['Ошибка', 'var(--color-semantic-status-error)']] },
];

export default {
  title: 'Foundations/Tokens',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export const Color = {
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.append(document.createElement('h1')); page.lastChild.textContent = 'Цвета';
    const intro = document.createElement('p'); intro.textContent = 'Семантические значения обращаются к примитивной палитре. Переключите тему в toolbar, чтобы увидеть цвета поверхностей.'; page.append(intro);
    for (const groupData of palettes) {
      const group = document.createElement('section'); group.className = 'ed-token-group';
      const title = document.createElement('h2'); title.textContent = groupData.title; group.append(title);
      const swatches = document.createElement('div'); swatches.className = 'ed-token-swatches';
      for (const [label, color] of groupData.tokens) { const item = document.createElement('div'); item.className = 'ed-token-swatch'; const sample = document.createElement('span'); sample.style.background = color; item.append(sample); const name = document.createElement('b'); name.textContent = label; item.append(name); const code = document.createElement('code'); code.textContent = color; item.append(code); swatches.append(item); }
      group.append(swatches); page.append(group);
    }
    const semantic = document.createElement('section'); semantic.className = 'ed-token-group'; semantic.innerHTML = '<h2>Семантические роли</h2><div class="ed-token-semantic"><div><span class="ed-token-role" style="background:var(--color-semantic-background-default)"></span><b>background / default</b><code>--color-semantic-background-default</code></div><div><span class="ed-token-role" style="background:var(--color-semantic-background-surface)"></span><b>background / surface</b><code>--color-semantic-background-surface</code></div><div><span class="ed-token-role" style="background:var(--color-semantic-action-primary)"></span><b>action / primary</b><code>--color-semantic-action-primary</code></div><div><span class="ed-token-role" style="background:var(--color-semantic-border-default)"></span><b>border / default</b><code>--color-semantic-border-default</code></div></div>'; page.append(semantic);
    return page;
  },
};

export const Typography = {
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.innerHTML = '<h1>Типографика</h1><p>Manrope задаёт выразительные заголовки, Inter — удобный ритм для длинного чтения.</p><section class="ed-type-specimen"><small>DISPLAY · 36 / 700</small><h2>Время учиться</h2><small>HEADING · 28 / 700</small><h3>Прогресс курса</h3><small>BODY · 16 / 400</small><p>Небольшие регулярные шаги помогают лучше усваивать сложные темы.</p><small>CAPTION · 12 / 500</small><span>ОБНОВЛЕНО СЕГОДНЯ</span></section>';
    return page;
  },
};

export const Spacing = {
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.innerHTML = '<h1>Размеры и движение</h1><p>Шкала отступов основана на 4 px. Радиусы и тени поддерживают мягкий характер интерфейса.</p>';
    const group = document.createElement('section'); group.className = 'ed-token-group';
    const title = document.createElement('h2'); title.textContent = 'Spacing'; group.append(title);
    for (const value of [1, 2, 3, 4, 5, 6, 8, 10, 12, 16]) { const row = document.createElement('div'); row.className = 'ed-space-row'; const label = document.createElement('code'); label.textContent = `space-${value}`; const bar = document.createElement('span'); bar.style.width = `var(--space-${value})`; row.append(label, bar); group.append(row); }
    page.append(group);
    const shapes = document.createElement('section'); shapes.className = 'ed-token-group'; shapes.innerHTML = '<h2>Radius · Shadow · Motion</h2><div class="ed-token-shapes"><div><span></span><b>radius / sm</b></div><div><span></span><b>radius / md</b></div><div><span></span><b>radius / lg</b></div><div><span></span><b>shadow / md</b></div><div><span></span><b>duration / base</b></div></div>'; page.append(shapes);
    return page;
  },
};

export const SourceFiles = {
  name: 'Source files',
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.innerHTML = '<h1>Исходные файлы токенов</h1><p>JSON хранит значения и семантические ссылки; Style Dictionary преобразует их в CSS custom properties.</p>';
    const samples = [
      ['tokens/primitives/colors.json', primitiveColors],
      ['tokens/themes/light.json', lightColors],
      ['tokens/themes/dark.json', darkColors],
      ['tokens/typography.json', typography],
      ['src/styles/tokens.css · generated', generatedCss],
    ];
    for (const [name, content] of samples) {
      const section = document.createElement('section'); section.className = 'ed-code-section';
      const title = document.createElement('h2'); title.textContent = name;
      const pre = document.createElement('pre'); pre.className = 'ed-code-block';
      pre.textContent = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
      section.append(title, pre); page.append(section);
    }
    return page;
  },
};

export const JsonTokens = {
  name: 'JSON tokens',
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.innerHTML = '<h1>JSON-токены</h1><p>Примитивные цвета отделены от семантических ролей; темы задают свои значения семантических токенов.</p>';
    for (const [name, value] of [['colors.json', primitiveColors], ['light.json', lightColors], ['dark.json', darkColors]]) {
      const section = document.createElement('section'); section.className = 'ed-code-section';
      const title = document.createElement('h2'); title.textContent = name;
      const pre = document.createElement('pre'); pre.className = 'ed-code-block'; pre.textContent = JSON.stringify(value, null, 2);
      section.append(title, pre); page.append(section);
    }
    return page;
  },
};

export const GeneratedCss = {
  name: 'Generated CSS',
  render: () => {
    const page = document.createElement('main'); page.className = 'ed-token-page';
    page.innerHTML = '<h1>Сгенерированный tokens.css</h1><p>Style Dictionary собирает CSS-переменные из исходных JSON-токенов. Тёмная тема добавляется отдельным файлом.</p>';
    const pre = document.createElement('pre'); pre.className = 'ed-code-block'; pre.textContent = generatedCss; page.append(pre);
    return page;
  },
};
