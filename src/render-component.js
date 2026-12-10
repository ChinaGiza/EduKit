const icons = {
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5ZM4 5.5v13A2.5 2.5 0 0 1 6.5 16H20',
  search: 'm20 20-4.4-4.4M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z',
  check: 'm5 12 4 4L19 6',
  'arrow-right': 'M5 12h14m-7-7 7 7-7 7',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  user: 'M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
};

const el = (tag, className = '', text = '') => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
};

const button = (label, variant = 'primary', size = 'md', disabled = false) => {
  const node = el('button', `ed-button ed-button--${variant} ed-button--${size}`, label);
  node.type = 'button';
  node.disabled = Boolean(disabled);
  return node;
};

const textInput = ({ type = 'text', placeholder = '', value = '', disabled = false, focus = false, error = false } = {}) => {
  const input = el('input', `ed-input${error ? ' is-error' : ''}`);
  input.type = type;
  input.placeholder = placeholder;
  input.value = value;
  input.disabled = Boolean(disabled);
  if (focus) requestAnimationFrame(() => input.focus());
  return input;
};

const labeledControl = (kind, props) => {
  const wrap = el('label', `ed-control ed-control--${kind}${props.disabled ? ' is-disabled' : ''}`);
  const input = el('input');
  input.type = kind === 'switch' ? 'checkbox' : kind;
  input.name = props.name || `${kind}-choice`;
  input.checked = Boolean(props.checked);
  input.disabled = Boolean(props.disabled);
  const visual = el('span', `ed-control__visual${props.checked ? ' is-checked' : ''}${props.focus ? ' is-focus-preview' : ''}`);
  const label = el('span', 'ed-control__label', props.label || 'Выбрать');
  wrap.append(input, visual, label);
  return wrap;
};

const icon = (name = 'book', size = 20) => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', icons[name] || icons.book);
  svg.append(path);
  return svg;
};

const renderers = {
  button: (p) => { const node = button(p.label || 'Продолжить', p.variant || 'primary', p.size || 'md', p.disabled); if (p.focus) node.classList.add('is-focus-preview'); if (p.hover) node.classList.add('is-hover-preview'); return node; },
  input: (p) => textInput(p),
  checkbox: (p) => labeledControl('checkbox', p),
  radio: (p) => labeledControl('radio', p),
  switch: (p) => labeledControl('switch', p),
  badge: (p) => el('span', `ed-badge ed-badge--${p.variant || 'info'}`, p.label || 'Метка'),
  icon: (p) => { const wrap = el('span', 'ed-icon'); wrap.append(icon(p.name, p.size)); return wrap; },
  avatar: (p) => {
    const wrap = el('span', `ed-avatar ed-avatar--${p.size || 'md'}`);
    wrap.setAttribute('aria-label', p.name || 'Пользователь');
    wrap.title = p.name || '';
    wrap.textContent = (p.name || 'Ученик').trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
    if (p.online) { const dot = el('i', 'ed-avatar__presence'); dot.setAttribute('aria-label', 'В сети'); wrap.append(dot); }
    return wrap;
  },
  spinner: (p) => { const wrap = el('span', 'ed-spinner-wrap'); const spinner = el('span', `ed-spinner ed-spinner--${p.size || 'md'}`); spinner.setAttribute('role', 'status'); spinner.setAttribute('aria-label', p.label || 'Загрузка'); wrap.append(spinner, el('span', '', p.label || 'Загрузка')); return wrap; },
  'form-field': (p) => {
    const wrap = el('div', 'ed-form-field');
    const label = el('label', 'ed-form-field__label', `${p.label || 'Поле'}${p.required ? ' *' : ''}`);
    const input = textInput({ type: p.type, placeholder: p.placeholder, disabled: p.disabled, error: Boolean(p.error) });
    label.htmlFor = `field-${Math.random().toString(36).slice(2, 8)}`;
    input.id = label.htmlFor;
    wrap.append(label, input);
    if (p.error) { const error = el('span', 'ed-form-field__error', p.error); error.setAttribute('role', 'alert'); wrap.append(error); }
    else if (p.helper) wrap.append(el('span', 'ed-form-field__helper', p.helper));
    return wrap;
  },
  'search-bar': (p) => {
    const form = el('form', 'ed-search-bar');
    form.addEventListener('submit', (event) => event.preventDefault());
    const input = textInput({ type: 'search', placeholder: p.placeholder || 'Найти курс', value: p.value || '' });
    input.setAttribute('aria-label', p.placeholder || 'Поиск');
    const submit = button(p.buttonLabel || 'Найти', 'primary', 'md');
    submit.type = 'submit';
    form.append(icon('search', 18), input, submit);
    return form;
  },
  pagination: (p) => {
    const total = Math.max(1, Number(p.total) || 1);
    const current = Math.min(total, Math.max(1, Number(p.current) || 1));
    const nav = el('nav', 'ed-pagination'); nav.setAttribute('aria-label', 'Страницы');
    const prev = button('←', 'secondary', 'sm', current === 1); prev.setAttribute('aria-label', 'Предыдущая страница');
    const next = button('→', 'secondary', 'sm', current === total); next.setAttribute('aria-label', 'Следующая страница');
    prev.addEventListener('click', () => { if (current > 1) nav.dataset.page = String(current - 1); });
    next.addEventListener('click', () => { if (current < total) nav.dataset.page = String(current + 1); });
    nav.append(prev);
    for (let page = 1; page <= total; page += 1) { const item = button(String(page), page === current ? 'primary' : 'ghost', 'sm'); item.setAttribute('aria-current', page === current ? 'page' : 'false'); item.addEventListener('click', () => { nav.dataset.page = String(page); }); nav.append(item); }
    nav.append(next);
    return nav;
  },
  breadcrumbs: (p) => {
    const nav = el('nav', 'ed-breadcrumbs'); nav.setAttribute('aria-label', 'Навигационная цепочка');
    const list = el('ol');
    (p.items || ['Курсы', 'Урок']).forEach((item, index, array) => { const li = el('li'); if (index === array.length - 1) { const current = el('span', '', item); current.setAttribute('aria-current', 'page'); li.append(current); } else { const link = el('a', '', item); link.href = '#'; link.addEventListener('click', (event) => event.preventDefault()); li.append(link); } list.append(li); });
    nav.append(list); return nav;
  },
  tabs: (p) => {
    const items = p.items || ['Обзор', 'Программа', 'Отзывы'];
    const tablist = el('div', 'ed-tabs'); tablist.setAttribute('role', 'tablist');
    items.forEach((name, index) => { const tab = button(name, Number(p.active) === index ? 'tab-active' : 'tab', 'md'); tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', String(Number(p.active) === index)); tab.addEventListener('click', () => { tablist.querySelectorAll('[role="tab"]').forEach((el, i) => { el.className = `ed-button ed-button--${i === index ? 'tab-active' : 'tab'} ed-button--md`; el.setAttribute('aria-selected', String(i === index)); }); }); tablist.append(tab); });
    return tablist;
  },
  tooltip: (p) => {
    const wrap = el('span', `ed-tooltip${p.show ? ' is-visible' : ''}`);
    const trigger = button(p.label || 'Подсказка', 'ghost', 'sm'); trigger.setAttribute('aria-describedby', 'ed-tooltip-text');
    const text = el('span', 'ed-tooltip__content', p.text || 'Дополнительная информация'); text.id = 'ed-tooltip-text';
    wrap.append(trigger, text); return wrap;
  },
  header: (p) => {
    const header = el('header', 'ed-header');
    const logo = el('a', 'ed-brand', p.brand || 'edukit'); logo.href = '#'; logo.addEventListener('click', (event) => event.preventDefault());
    const nav = el('nav', 'ed-header__nav'); nav.setAttribute('aria-label', 'Основная навигация');
    ['Мои курсы', 'Расписание', 'Задания', 'Ученики'].forEach((name) => { const a = el('a', name === (p.active || 'Мои курсы') ? 'is-active' : '', name); a.href = '#'; a.addEventListener('click', (event) => event.preventDefault()); nav.append(a); });
    const actions = el('div', 'ed-header__actions'); actions.append(button('Помощь', 'ghost', 'sm'), el('span', 'ed-header__user', p.user || 'Алина'));
    header.append(logo, nav, actions); return header;
  },
  footer: (p) => {
    const footer = el('footer', 'ed-footer');
    const top = el('div', 'ed-footer__top'); top.append(el('a', 'ed-brand', p.brand || 'edukit'), el('p', '', 'Учиться проще, когда путь понятен.'));
    const links = el('nav', 'ed-footer__links'); links.setAttribute('aria-label', 'Ссылки в подвале');
    ['О платформе', 'Поддержка', 'Политика данных'].forEach((text) => { const a = el('a', '', text); a.href = '#'; a.addEventListener('click', (event) => event.preventDefault()); links.append(a); });
    footer.append(top, links, el('small', 'ed-footer__copyright', `© ${p.year || 2026} EduKit`)); return footer;
  },
  card: (p) => {
    const card = el('article', 'ed-card');
    const cover = el('div', 'ed-card__cover'); cover.append(icon('book', 30), el('span', '', p.category || 'Курс'));
    const body = el('div', 'ed-card__body'); body.append(el('span', 'ed-card__eyebrow', p.category || 'Курс'), el('h3', '', p.title || 'Название курса'), el('p', '', p.text || 'Короткое описание курса.'));
    const footer = el('div', 'ed-card__footer'); const progress = el('div', 'ed-progress'); const bar = el('span'); bar.style.width = `${Math.max(0, Math.min(100, Number(p.progress) || 0))}%`; progress.append(bar); footer.append(progress, el('small', '', `${Math.max(0, Math.min(100, Number(p.progress) || 0))}%`), button(p.actionLabel || 'Открыть', 'secondary', 'sm'));
    card.append(cover, body, footer); return card;
  },
  modal: (p) => {
    const wrap = el('div', `ed-modal-stage${p.open ? ' is-open' : ''}`);
    const trigger = button('Показать диалог', 'secondary', 'sm');
    const overlay = el('div', `ed-modal-overlay${p.open ? ' is-open' : ''}`);
    overlay.setAttribute('role', 'presentation');
    const dialog = el('section', 'ed-modal'); dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); dialog.setAttribute('aria-labelledby', 'ed-modal-title');
    const close = button('×', 'ghost', 'sm'); close.setAttribute('aria-label', 'Закрыть');
    const head = el('div', 'ed-modal__head'); head.append(el('span', 'ed-modal__icon', '?'), close);
    const content = el('div', 'ed-modal__content'); const title = el('h2', '', p.title || 'Подтвердите действие'); title.id = 'ed-modal-title'; content.append(title, el('p', '', p.text || 'Проверьте действие перед продолжением.'));
    const actions = el('div', 'ed-modal__actions'); const cancel = button(p.cancelLabel || 'Отмена', 'secondary', 'md'); const confirm = button(p.confirmLabel || 'Подтвердить', 'primary', 'md'); actions.append(cancel, confirm);
    dialog.append(head, content, actions); overlay.append(dialog);
    const setOpen = (open) => { overlay.classList.toggle('is-open', open); wrap.classList.toggle('is-open', open); };
    trigger.addEventListener('click', () => setOpen(true)); close.addEventListener('click', () => setOpen(false)); cancel.addEventListener('click', () => setOpen(false)); overlay.addEventListener('click', (event) => { if (event.target === overlay) setOpen(false); });
    wrap.append(trigger, overlay); return wrap;
  },
  table: (p) => {
    const wrap = el('div', 'ed-table-wrap');
    if (p.empty) { wrap.append(el('div', 'ed-empty', p.caption || 'Данные появятся позже.')); return wrap; }
    const table = el('table', 'ed-table'); const caption = el('caption', '', p.caption || 'Последние задания'); caption.className = 'ed-table__caption';
    const thead = el('thead'); const heading = el('tr'); ['Задание', 'Курс', 'Срок', 'Статус'].forEach((text) => heading.append(el('th', '', text))); thead.append(heading);
    const tbody = el('tbody');
    [['Контрольная № 3', 'Алгебра', 'Сегодня', ['К отправке', 'warning']], ['Практика по теме', 'Геометрия', '12 июня', ['Проверено', 'success']], ['Словарный диктант', 'Английский', '14 июня', ['В работе', 'info']]].forEach((row) => { const tr = el('tr'); tr.append(el('td', '', row[0]), el('td', '', row[1]), el('td', '', row[2])); const status = el('td'); status.append(el('span', `ed-badge ed-badge--${row[3][1]}`, row[3][0])); tr.append(status); tbody.append(tr); });
    table.append(caption, thead, tbody); wrap.append(table); return wrap;
  },
  form: (p) => {
    const form = el('form', 'ed-form'); form.addEventListener('submit', (event) => event.preventDefault());
    form.append(el('h3', '', p.title || 'Форма'), el('p', 'ed-form__intro', 'Расскажите немного о себе, и мы свяжемся с вами.'));
    form.append(renderers['form-field']({ label: 'Ваше имя', placeholder: 'Имя и фамилия', required: true }));
    form.append(renderers['form-field']({ label: 'Электронная почта', type: 'email', placeholder: 'name@example.com', required: true }));
    const selectField = el('div', 'ed-form-field'); const label = el('label', 'ed-form-field__label', 'Удобное время'); const select = el('select', 'ed-input'); ['Выберите время', 'Утром', 'Днём', 'Вечером'].forEach((option, i) => { const opt = el('option', '', option); opt.value = i ? option : ''; select.append(opt); }); selectField.append(label, select); form.append(selectField);
    const consent = labeledControl('checkbox', { label: 'Согласен на обработку данных', checked: false }); consent.classList.add('ed-form__consent'); form.append(consent, button(p.loading ? 'Отправляем…' : (p.submitLabel || 'Отправить'), 'primary', 'md', p.loading));
    return form;
  },
};

export function renderComponent(id, props = {}) {
  const renderer = renderers[id];
  if (!renderer) throw new Error(`Unknown EduKit component: ${id}`);
  return renderer(props);
}
