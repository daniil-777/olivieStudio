import { requestAccess } from './channel.js';

const messages = {
  en: { heading: 'Sign in', tagline: 'Market replay and model research', username: 'Username', password: 'Password',
    submit: 'Sign in', busy: 'Signing in…', show: 'Show password', hide: 'Hide password',
    credentials: 'The username or password is incorrect.', unavailable: 'Sign-in is unavailable. Reload this page to try again.',
    unsupported: 'Open this page over HTTPS in a browser with service workers and site storage enabled.' },
  ru: { heading: 'Вход в студию', tagline: 'Воспроизведение торгов и исследование моделей', username: 'Логин', password: 'Пароль',
    submit: 'Войти', busy: 'Входим…', show: 'Показать пароль', hide: 'Скрыть пароль',
    credentials: 'Неверный логин или пароль.', unavailable: 'Не удалось выполнить вход. Обновите страницу и попробуйте снова.',
    unsupported: 'Откройте страницу по HTTPS в браузере с поддержкой сервис-воркеров и включённым хранилищем сайтов.' },
};
const root = new URL('../', import.meta.url);
const language = document.querySelector('#language');
const form = document.querySelector('#sign-in');
const password = form.elements.password;
const submit = document.querySelector('#submit');
const reveal = document.querySelector('#reveal');
let locale = new URL(location.href).searchParams.get('lang');
if (!Object.hasOwn(messages, locale)) {
  try { locale = localStorage.getItem('olivie.locale'); } catch { /* Storage may be unavailable. */ }
}
if (!Object.hasOwn(messages, locale)) locale = 'en';
let error = '';
let busy = false;
let worker;

function render() {
  const copy = messages[locale];
  document.documentElement.lang = locale;
  document.title = copy.heading + ' · Olivie Studio';
  language.value = locale;
  for (const element of document.querySelectorAll('[data-copy]')) {
    element.textContent = copy[element.dataset.copy];
  }
  if (busy) submit.firstElementChild.textContent = copy.busy;
  reveal.setAttribute('aria-label', password.type === 'password' ? copy.show : copy.hide);
  reveal.setAttribute('aria-pressed', String(password.type === 'text'));
  document.querySelector('#error').textContent = copy[error] || '';
  submit.disabled = busy || !worker;
}

language.addEventListener('change', () => {
  locale = language.value;
  try { localStorage.setItem('olivie.locale', locale); } catch { /* The URL retains the choice. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', locale);
  history.replaceState(null, '', url);
  render();
});
reveal.addEventListener('click', () => {
  password.type = password.type === 'password' ? 'text' : 'password';
  render();
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!worker || busy) return;
  busy = true;
  error = '';
  render();
  try {
    const result = await requestAccess(navigator.serviceWorker.controller, 'sign-in', { username: form.elements.username.value, password: password.value });
    if (result.expires) { password.value = ''; location.reload(); return; }
    error = result.error || 'unavailable';
    if (error === 'credentials') { password.focus(); password.select(); }
  } catch { error = 'unavailable'; }
  busy = false;
  render();
});

async function start() {
  render();
  if (!window.isSecureContext || !navigator.serviceWorker || !window.crypto?.subtle || !window.DecompressionStream) {
    error = 'unsupported'; render(); return;
  }
  try {
    await navigator.serviceWorker.register(new URL('access-worker.js', root), { scope: root.href, updateViaCache: 'none' });
    await navigator.serviceWorker.ready;
    const expected = new URL('access-worker.js', root).href;
    if (navigator.serviceWorker.controller?.scriptURL !== expected) await new Promise((resolve, reject) => {
      function onChange() {
        if (navigator.serviceWorker.controller?.scriptURL !== expected) return;
        clearTimeout(timer);
        navigator.serviceWorker.removeEventListener('controllerchange', onChange);
        resolve();
      }
      const timer = setTimeout(() => {
        navigator.serviceWorker.removeEventListener('controllerchange', onChange);
        reject(new Error('The sign-in worker did not take control.'));
      }, 15_000);
      navigator.serviceWorker.addEventListener('controllerchange', onChange);
      onChange();
    });
    worker = navigator.serviceWorker.controller;
    const status = await requestAccess(worker, 'status');
    if (status.expires) { location.reload(); return; }
    error = status.error || '';
  } catch { error = 'unavailable'; }
  render();
}
start();
