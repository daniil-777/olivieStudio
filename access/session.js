import { requestAccess } from './channel.js';

const button = document.createElement('button');
button.type = 'button';
button.id = 'studio-sign-out';
button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H5v16h5M10 12h11m-4-4 4 4-4 4"/></svg>';
const localize = () => {
  button.title = document.documentElement.lang === 'ru' ? 'Выйти' : 'Sign out';
  button.setAttribute('aria-label', button.title);
};
localize();
document.querySelector('[data-olivie-language-picker]')?.before(button);
document.addEventListener('olivie:localechange', localize);

let timer;
let reloading = false;
function lockScreen() {
  if (reloading) return;
  reloading = true;
  document.documentElement.style.visibility = 'hidden';
  location.reload();
}
async function checkSession() {
  clearTimeout(timer);
  try {
    const status = await requestAccess(navigator.serviceWorker.controller, 'status');
    if (!status.expires || status.expires <= Date.now()) { lockScreen(); return; }
    timer = setTimeout(checkSession, status.expires - Date.now());
  } catch { lockScreen(); }
}
button.addEventListener('click', async () => {
  button.disabled = true;
  try {
    const result = await requestAccess(navigator.serviceWorker.controller, 'sign-out');
    if (!result.error) lockScreen();
  } finally { button.disabled = false; }
});
navigator.serviceWorker.addEventListener('message', event => {
  if (event.data?.type === 'olivie-signed-out') lockScreen();
});
navigator.serviceWorker.addEventListener('controllerchange', checkSession);
window.addEventListener('pageshow', checkSession);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkSession(); });
checkSession();
