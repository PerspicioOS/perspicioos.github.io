'use strict';

// E-mail institucional. Vazio, o site mostra "Endereço em breve"; preenchido, mostra o botão.
const contactEmail = '';

const root = document.documentElement;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const apps = window.PERSPICIO_APPS;

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* armazenamento bloqueado */ } },
};

// ---------- Idiomas ----------
// O português é o texto do próprio HTML; aqui fica só o inglês e o que o JavaScript cria.
const en = {
  headline1: 'Your computer.', headline2: 'Your data.', headline3: 'Your choices.',
  intro: 'A free operating system based on Debian, designed for people. Simple to use. Free to transform.',
  get: 'Discover Perspicio OS', source: 'Source code',
  navApps: 'Apps', navProject: 'Project', navCommunity: 'Community', navDownload: 'Download',
  appsTitle: 'Apps', projectTitle: 'Project',
  respect: 'Technology that respects you.',
  privacy: 'Privacy', privacyText: 'No project-operated telemetry or data collection.',
  freedom: 'Freedom', freedomText: 'Apps designed to be replaceable without compromising the system base.',
  simple: 'Simplicity', simpleText: 'A clean, intuitive experience for everyday use.',
  open: 'Open source', openText: 'Shared knowledge and transparent development.',
  communityTitle: 'Community', listen1: 'We listen to our users.', listen2: 'We don’t monitor them.',
  whatsappText: 'Take part, get help and send suggestions.', whatsappAction: 'Join the community',
  githubText: 'Browse the source code, contribute and report bugs on each project’s page.', githubAction: 'Open GitHub',
  email: 'Email', emailText: 'Institutional contact.', emailAction: 'Send email', emailSoon: 'Address coming soon',
  communityNote: 'Participation is voluntary. WhatsApp is a third-party platform with its own terms and privacy policy.',
  downloadTitle: 'Your next operating system.', version: 'Perspicio OS 0.1.1 Alpha',
  downloadText: 'Debian 13 · 64-bit · 1.80 GB',
  downloadAction: 'Download Perspicio OS',
  releaseNotes: 'Release notes',
  downloadVerified: 'Verified integrity and provenance.',
  alphaWarning: 'Alpha version intended for testing and evaluation. Back up your data before installation.',
  follow: 'Follow development',
  motto: 'Free knowledge. Technology for everyone.', footer: 'Independent free software project.',
};
const pt = Object.fromEntries($$('[data-t]').map(el => [el.dataset.t, el.textContent]));
const ui = {
  pt: {
    title: 'Perspicio OS', description: 'Perspicio OS: liberdade, privacidade e simplicidade.',
    switchLanguage: 'Mudar para inglês', light: 'Usar tema claro', dark: 'Usar tema escuro',
    minimize: 'Minimizar', maximize: 'Maximizar', restore: 'Restaurar', close: 'Fechar',
    reopen: name => `Abrir ${name}`, shot: name => `Captura de tela do ${name}`,
    code: name => `Código-fonte do ${name}`, codeShort: 'Código-fonte', home: 'Início', dock: 'Navegação', appList: 'Aplicativos',
  },
  en: {
    title: 'Perspicio OS', description: 'Perspicio OS: freedom, privacy and simplicity.',
    switchLanguage: 'Switch to Portuguese', light: 'Use light theme', dark: 'Use dark theme',
    minimize: 'Minimize', maximize: 'Maximize', restore: 'Restore', close: 'Close',
    reopen: name => `Open ${name}`, shot: name => `Screenshot of ${name}`,
    code: name => `${name} source code`, codeShort: 'Source code', home: 'Home', dock: 'Navigation', appList: 'Apps',
  },
};

let language = store.get('perspicio-language') === 'en' ? 'en' : 'pt';
let current = apps[0];

// ---------- Aplicativos ----------
const list = $('#app-list');
const panel = $('#app-panel');

for (const app of apps) {
  const item = document.createElement('button');
  item.type = 'button';
  item.className = 'sidebar-item';
  item.id = `app-${app.id}`;
  item.setAttribute('role', 'tab');
  item.setAttribute('aria-controls', 'app-panel');
  const icon = new Image(22, 22);
  icon.src = `assets/icons/${app.id}.svg`;
  icon.alt = '';
  item.append(icon, app.name);
  item.addEventListener('click', () => showApp(app));
  list.append(item);
}

list.addEventListener('keydown', event => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
  let index = apps.indexOf(current);
  if (step) index = (index + step + apps.length) % apps.length;
  else if (event.key === 'Home') index = 0;
  else if (event.key === 'End') index = apps.length - 1;
  else return;
  event.preventDefault();
  showApp(apps[index]);
  $(`#app-${apps[index].id}`).focus();
});

function showApp(app) {
  current = app;
  for (const item of list.children) {
    const selected = item.id === `app-${app.id}`;
    item.setAttribute('aria-selected', selected);
    item.tabIndex = selected ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', `app-${app.id}`);
  $('#app-name').textContent = app.name;
  $('#app-icon').src = `assets/icons/${app.id}.svg`;
  [$('#app-kind').textContent, $('#app-text').textContent] = app[language];

  const source = $('#app-source');
  source.href = `https://github.com/PerspicioOS/${app.id}`;
  source.textContent = ui[language].codeShort;
  source.setAttribute('aria-label', ui[language].code(app.name));

  const theme = app.shots[root.dataset.theme] ? root.dataset.theme : Object.keys(app.shots)[0];
  const [width, height] = app.shots[theme];
  const shot = new Image(width, height);
  shot.alt = ui[language].shot(app.name);
  shot.decoding = 'async';
  // Em porcentagem para o canto acompanhar a captura em qualquer tamanho
  if (app.radius) shot.style.borderRadius = `${app.radius / width * 100}% / ${app.radius / height * 100}%`;
  shot.src = `assets/screens/${app.id}-${theme}.webp`;
  $('#app-shot').replaceChildren(shot);
}

// ---------- Comunidade ----------
if (contactEmail) {
  const link = $('#email-link');
  link.href = `mailto:${contactEmail}`;
  link.title = contactEmail;
  link.hidden = false;
  $('#email-status').hidden = true;
}

// ---------- Janelas ----------
for (const win of $$('.window[data-window]')) {
  const controls = document.createElement('div');
  controls.className = 'window-controls';
  for (const action of ['minimize', 'maximize', 'close']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'window-control';
    button.dataset.action = action;
    button.style.setProperty('--dot', `var(--window-${action})`);
    button.addEventListener('click', () => {
      if (action === 'maximize') {
        win.classList.toggle('is-maximized');
        labelWindows();
      } else {
        setOpen(win, false);
        $('.reopen .pill', win.parentElement).focus();
      }
    });
    controls.append(button);
  }
  $('.titlebar', win).append(controls);

  const reopen = document.createElement('p');
  reopen.className = 'reopen';
  reopen.hidden = true;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pill';
  button.addEventListener('click', () => {
    setOpen(win, true);
    $('.window-control', win).focus({ preventScroll: true });
  });
  reopen.append(button);
  win.after(reopen);
}

function setOpen(win, open) {
  win.hidden = !open;
  win.nextElementSibling.hidden = open;
}

function labelWindows() {
  const words = ui[language];
  for (const win of $$('.window[data-window]')) {
    const name = (language === 'pt' ? pt : en)[win.dataset.window];
    $('.reopen .pill', win.parentElement).textContent = words.reopen(name);
    for (const button of $$('.window-control', win)) {
      const { action } = button.dataset;
      const label = action === 'maximize' && win.classList.contains('is-maximized') ? words.restore : words[action];
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }
}

// ---------- Dock ----------
const links = $$('.dock a[href^="#"]');
const sections = links.map(link => $(link.hash));

for (const link of links) {
  // Como na dock do sistema, clicar no item reabre a janela fechada
  link.addEventListener('click', () => {
    const win = $('.window[data-window]', $(link.hash));
    if (win?.hidden) setOpen(win, true);
  });
}

function markCurrent() {
  const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
  let index = atEnd ? sections.length - 1 : 0;
  if (!atEnd) sections.forEach((section, i) => { if (section.getBoundingClientRect().top < innerHeight * .4) index = i; });
  links.forEach((link, i) => (i === index ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')));
}
addEventListener('scroll', markCurrent, { passive: true });
addEventListener('resize', markCurrent);

function tick() {
  const now = new Date();
  const clock = $('#clock');
  clock.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  setTimeout(tick, 60000 - now.getTime() % 60000);
}

// ---------- Idioma e tema ----------
function render() {
  const words = ui[language];
  root.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.title = words.title;
  $('meta[name="description"]').content = words.description;
  for (const el of $$('[data-t]')) el.textContent = (language === 'pt' ? pt : en)[el.dataset.t];

  const languageButton = $('#language');
  languageButton.textContent = language === 'pt' ? 'EN' : 'PT';
  languageButton.setAttribute('aria-label', words.switchLanguage);
  languageButton.title = words.switchLanguage;
  const themeButton = $('#theme');
  themeButton.title = root.dataset.theme === 'dark' ? words.light : words.dark;
  themeButton.setAttribute('aria-label', themeButton.title);
  $('.dock nav').setAttribute('aria-label', words.dock);
  $('.dock-home').setAttribute('aria-label', words.home);
  list.setAttribute('aria-label', words.appList);

  labelWindows();
  showApp(current);
}

$('#language').addEventListener('click', () => {
  language = language === 'pt' ? 'en' : 'pt';
  store.set('perspicio-language', language);
  render();
});

$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('perspicio-theme', root.dataset.theme);
  render();
});

// Sem escolha salva, acompanha o tema do sistema enquanto a página está aberta
matchMedia('(prefers-color-scheme: light)').addEventListener('change', event => {
  if (store.get('perspicio-theme')) return;
  root.dataset.theme = event.matches ? 'light' : 'dark';
  render();
});

render();
markCurrent();
tick();
