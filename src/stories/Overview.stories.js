import { componentCatalog } from '../components/catalog.js';

export default {
  title: 'Start here/Overview',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export const EduKit = {
  render: () => {
    const page = document.createElement('main');
    page.className = 'ed-overview';
    const hero = document.createElement('section');
    hero.className = 'ed-overview__hero';
    hero.innerHTML = '<div><span class="ed-overview__eyebrow">DESIGN SYSTEM · VERSION 1.0.0</span><h1>Учиться проще,<br>когда путь понятен.</h1><p>EduKit — спокойная и последовательная система компонентов для онлайн-школ и LMS.</p><div class="ed-overview__chips"><span>21 компонент</span><span>2 темы</span><span>Atomic Design</span></div></div><div class="ed-overview__art"><div class="ed-overview__orb"></div><div class="ed-overview__card"><span class="ed-overview__book">✦</span><small>СЕГОДНЯ</small><strong>3 новых урока</strong><span>Ты отлично справляешься!</span><div class="ed-overview__progress"><i></i></div></div></div>';
    const principles = document.createElement('section');
    principles.className = 'ed-overview__section';
    principles.innerHTML = '<span class="ed-overview__eyebrow">НАШИ ПРИНЦИПЫ</span><div class="ed-overview__principles"><article><b>01</b><h3>Ясность</h3><p>Каждое действие и состояние понятны без дополнительных объяснений.</p></article><article><b>02</b><h3>Поддержка</h3><p>Интерфейс помогает учиться и не отвлекает от содержания.</p></article><article><b>03</b><h3>Доступность</h3><p>Клавиатурный ввод, подписи и видимый фокус входят в основу.</p></article><article><b>04</b><h3>Согласованность</h3><p>Одинаковые паттерны ведут себя одинаково во всех сценариях.</p></article><article><b>05</b><h3>Модульность</h3><p>Компоненты можно сочетать и расширять через токены и варианты.</p></article></div>';
    const inventory = document.createElement('section');
    inventory.className = 'ed-overview__section';
    inventory.innerHTML = '<span class="ed-overview__eyebrow">БИБЛИОТЕКА КОМПОНЕНТОВ</span><h2>От базовых элементов к целым сценариям</h2>';
    const groups = document.createElement('div'); groups.className = 'ed-overview__groups';
    for (const [level, title] of [['Atom', 'Atoms'], ['Molecule', 'Molecules'], ['Organism', 'Organisms']]) {
      const card = document.createElement('article'); card.className = 'ed-overview__group';
      const items = componentCatalog.filter((item) => item.level === level);
      card.innerHTML = `<span class="ed-overview__count">${String(items.length).padStart(2, '0')}</span><h3>${title}</h3><p>${items.map((item) => item.name).join(' · ')}</p>`;
      groups.append(card);
    }
    inventory.append(groups);
    const footer = document.createElement('footer'); footer.className = 'ed-overview__footer'; footer.innerHTML = '<span class="ed-brand">edukit</span><span>Made for curious minds.</span><span>SemVer · 1.0.0</span>';
    page.append(hero, principles, inventory, footer);
    return page;
  },
};
