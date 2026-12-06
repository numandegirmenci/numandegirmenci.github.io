'use strict';

// Sosyal bağlantılar yalnızca doğrulandıktan sonra etkinleştirilir.
const SOCIAL_URLS = {
  instagram: '',
  youtube: ''
};

const PREVIEWS = [
  {
    "title": "Belge İzi",
    "description": "Android / Belge tarama ve PDF",
    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22760%22%20viewBox%3D%220%200%201200%20760%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2312313e%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23101522%22%2F%3E%3C%2FlinearGradient%3E%3Cpattern%20id%3D%22grid%22%20width%3D%2248%22%20height%3D%2248%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M48%200H0V48%22%20fill%3D%22none%22%20stroke%3D%22%2352c9be%22%20opacity%3D%22.09%22%2F%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23grid)%22%2F%3E%3Ccircle%20cx%3D%22950%22%20cy%3D%22100%22%20r%3D%22290%22%20fill%3D%22%2352c9be%22%20opacity%3D%22.07%22%2F%3E%3Cg%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%3Ctext%20x%3D%2292%22%20y%3D%22142%22%20font-size%3D%2220%22%20letter-spacing%3D%223%22%20font-weight%3D%22700%22%20fill%3D%22%2352c9be%22%3EANDROID%20%C2%B7%20BELGE%20TARAMA%3C%2Ftext%3E%3Ctext%20x%3D%2288%22%20y%3D%22248%22%20font-size%3D%2276%22%20font-weight%3D%22750%22%20fill%3D%22%23f5f7ff%22%3EBelge%20%C4%B0zi%3C%2Ftext%3E%3Ctext%20x%3D%2292%22%20y%3D%22302%22%20font-size%3D%2224%22%20fill%3D%22%23c1cbda%22%3EGeli%C5%9Ftirme%20a%C5%9Famas%C4%B1nda%3C%2Ftext%3E%3Crect%20x%3D%2292%22%20y%3D%22364%22%20width%3D%22365%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%2352c9be%22%2F%3E%3Ctext%20x%3D%2292%22%20y%3D%22650%22%20font-size%3D%2219%22%20fill%3D%22%23a9b5c8%22%20letter-spacing%3D%222%22%3ETEMSiLi%20PROJE%20G%C3%96RSELi%3C%2Ftext%3E%3Crect%20x%3D%22655%22%20y%3D%22100%22%20width%3D%22430%22%20height%3D%22560%22%20rx%3D%2242%22%20fill%3D%22%23101724%22%20stroke%3D%22%2352c9be%22%20stroke-opacity%3D%22.55%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22684%22%20y%3D%22127%22%20width%3D%22372%22%20height%3D%22113%22%20rx%3D%2222%22%20fill%3D%22%2312313e%22%2F%3E%3Ctext%20x%3D%22710%22%20y%3D%22197%22%20font-size%3D%2242%22%20fill%3D%22%2352c9be%22%3E%E2%96%A4%3C%2Ftext%3E%3Ctext%20x%3D%22776%22%20y%3D%22195%22%20font-size%3D%2230%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f7ff%22%3EBelge%20%C4%B0zi%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22266%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22307%22%20r%3D%2213%22%20fill%3D%22%2352c9be%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22315%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EBelge%20tarama%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22371%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22412%22%20r%3D%2213%22%20fill%3D%22%2352c9be%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22420%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EOCR%20%E2%80%A2%20PDF%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22476%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22517%22%20r%3D%2213%22%20fill%3D%22%2352c9be%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22525%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3ED%C3%BCzenle%20ve%20payla%C5%9F%3C%2Ftext%3E%3Crect%20x%3D%22800%22%20y%3D%22625%22%20width%3D%22140%22%20height%3D%226%22%20rx%3D%223%22%20fill%3D%22%2352c9be%22%20opacity%3D%22.7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
    "alt": "Belge İzi için temsili proje görseli",
    "href": "#project-belge"
  },
  {
    "title": "Mesaj İzi",
    "description": "Android / Akıllı SMS yönetimi",
    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22760%22%20viewBox%3D%220%200%201200%20760%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%2320264b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23101522%22%2F%3E%3C%2FlinearGradient%3E%3Cpattern%20id%3D%22grid%22%20width%3D%2248%22%20height%3D%2248%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M48%200H0V48%22%20fill%3D%22none%22%20stroke%3D%22%239db4ff%22%20opacity%3D%22.09%22%2F%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23grid)%22%2F%3E%3Ccircle%20cx%3D%22950%22%20cy%3D%22100%22%20r%3D%22290%22%20fill%3D%22%239db4ff%22%20opacity%3D%22.07%22%2F%3E%3Cg%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%3Ctext%20x%3D%2292%22%20y%3D%22142%22%20font-size%3D%2220%22%20letter-spacing%3D%223%22%20font-weight%3D%22700%22%20fill%3D%22%239db4ff%22%3EANDROID%20%C2%B7%20AKILLI%20SMS%3C%2Ftext%3E%3Ctext%20x%3D%2288%22%20y%3D%22248%22%20font-size%3D%2276%22%20font-weight%3D%22750%22%20fill%3D%22%23f5f7ff%22%3EMesaj%20%C4%B0zi%3C%2Ftext%3E%3Ctext%20x%3D%2292%22%20y%3D%22302%22%20font-size%3D%2224%22%20fill%3D%22%23c1cbda%22%3EA%C3%A7%C4%B1k%20kaynak%20%C2%B7%20%C3%96nizleme%3C%2Ftext%3E%3Crect%20x%3D%2292%22%20y%3D%22364%22%20width%3D%22365%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%239db4ff%22%2F%3E%3Ctext%20x%3D%2292%22%20y%3D%22650%22%20font-size%3D%2219%22%20fill%3D%22%23a9b5c8%22%20letter-spacing%3D%222%22%3ETEMSiLi%20PROJE%20G%C3%96RSELi%3C%2Ftext%3E%3Crect%20x%3D%22655%22%20y%3D%22100%22%20width%3D%22430%22%20height%3D%22560%22%20rx%3D%2242%22%20fill%3D%22%23101724%22%20stroke%3D%22%239db4ff%22%20stroke-opacity%3D%22.55%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22684%22%20y%3D%22127%22%20width%3D%22372%22%20height%3D%22113%22%20rx%3D%2222%22%20fill%3D%22%2320264b%22%2F%3E%3Ctext%20x%3D%22710%22%20y%3D%22197%22%20font-size%3D%2242%22%20fill%3D%22%239db4ff%22%3E%E2%9C%89%3C%2Ftext%3E%3Ctext%20x%3D%22776%22%20y%3D%22195%22%20font-size%3D%2230%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f7ff%22%3EMesaj%20%C4%B0zi%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22266%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22307%22%20r%3D%2213%22%20fill%3D%22%239db4ff%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22315%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EAk%C4%B1ll%C4%B1%20gelen%20kutusu%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22371%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22412%22%20r%3D%2213%22%20fill%3D%22%239db4ff%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22420%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EFinans%20%E2%80%A2%20Faturalar%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22476%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22517%22%20r%3D%2213%22%20fill%3D%22%239db4ff%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22525%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EDo%C4%9Frulama%20kodlar%C4%B1%3C%2Ftext%3E%3Crect%20x%3D%22800%22%20y%3D%22625%22%20width%3D%22140%22%20height%3D%226%22%20rx%3D%223%22%20fill%3D%22%239db4ff%22%20opacity%3D%22.7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
    "alt": "Mesaj İzi için temsili proje görseli",
    "href": "https://github.com/numandegirmenci/MesajIzi"
  },
  {
    "title": "Günİzi",
    "description": "Android / Ses kaydı ve yerel analiz",
    "image": "./assets/gunizi.svg",
    "alt": "Günİzi için temsili Android uygulama görseli",
    "href": "https://github.com/numandegirmenci/gunizi-android"
  },
  {
    "title": "Bildirim İzi",
    "description": "Android / Bildirim yönetimi prototipi",
    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22760%22%20viewBox%3D%220%200%201200%20760%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23393020%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23101522%22%2F%3E%3C%2FlinearGradient%3E%3Cpattern%20id%3D%22grid%22%20width%3D%2248%22%20height%3D%2248%22%20patternUnits%3D%22userSpaceOnUse%22%3E%3Cpath%20d%3D%22M48%200H0V48%22%20fill%3D%22none%22%20stroke%3D%22%23e8c277%22%20opacity%3D%22.09%22%2F%3E%3C%2Fpattern%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22760%22%20fill%3D%22url(%23grid)%22%2F%3E%3Ccircle%20cx%3D%22950%22%20cy%3D%22100%22%20r%3D%22290%22%20fill%3D%22%23e8c277%22%20opacity%3D%22.07%22%2F%3E%3Cg%20font-family%3D%22system-ui%2C%20sans-serif%22%3E%3Ctext%20x%3D%2292%22%20y%3D%22142%22%20font-size%3D%2220%22%20letter-spacing%3D%223%22%20font-weight%3D%22700%22%20fill%3D%22%23e8c277%22%3EANDROID%20%C2%B7%20B%C4%B0LD%C4%B0R%C4%B0M%20Y%C3%96NET%C4%B0M%C4%B0%3C%2Ftext%3E%3Ctext%20x%3D%2288%22%20y%3D%22248%22%20font-size%3D%2276%22%20font-weight%3D%22750%22%20fill%3D%22%23f5f7ff%22%3EBildirim%20%C4%B0zi%3C%2Ftext%3E%3Ctext%20x%3D%2292%22%20y%3D%22302%22%20font-size%3D%2224%22%20fill%3D%22%23c1cbda%22%3Ev0.1%20%C2%B7%20Kaynak%20kod%20prototipi%3C%2Ftext%3E%3Crect%20x%3D%2292%22%20y%3D%22364%22%20width%3D%22365%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%23e8c277%22%2F%3E%3Ctext%20x%3D%2292%22%20y%3D%22650%22%20font-size%3D%2219%22%20fill%3D%22%23a9b5c8%22%20letter-spacing%3D%222%22%3ETEMSiLi%20PROJE%20G%C3%96RSELi%3C%2Ftext%3E%3Crect%20x%3D%22655%22%20y%3D%22100%22%20width%3D%22430%22%20height%3D%22560%22%20rx%3D%2242%22%20fill%3D%22%23101724%22%20stroke%3D%22%23e8c277%22%20stroke-opacity%3D%22.55%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%22684%22%20y%3D%22127%22%20width%3D%22372%22%20height%3D%22113%22%20rx%3D%2222%22%20fill%3D%22%23393020%22%2F%3E%3Ctext%20x%3D%22710%22%20y%3D%22197%22%20font-size%3D%2242%22%20fill%3D%22%23e8c277%22%3E%E2%97%89%3C%2Ftext%3E%3Ctext%20x%3D%22776%22%20y%3D%22195%22%20font-size%3D%2230%22%20font-weight%3D%22700%22%20fill%3D%22%23f5f7ff%22%3EBildirim%20%C4%B0zi%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22266%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22307%22%20r%3D%2213%22%20fill%3D%22%23e8c277%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22315%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EBildirim%20ge%C3%A7mi%C5%9Fi%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22371%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22412%22%20r%3D%2213%22%20fill%3D%22%23e8c277%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22420%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3E%C4%B0%C5%9Flem%20gerekli%3C%2Ftext%3E%3Crect%20x%3D%22684%22%20y%3D%22476%22%20width%3D%22372%22%20height%3D%2282%22%20rx%3D%2218%22%20fill%3D%22%231c2535%22%2F%3E%3Ccircle%20cx%3D%22723%22%20cy%3D%22517%22%20r%3D%2213%22%20fill%3D%22%23e8c277%22%20opacity%3D%22.85%22%2F%3E%3Ctext%20x%3D%22750%22%20y%3D%22525%22%20font-size%3D%2223%22%20fill%3D%22%23e6edf7%22%3EAk%C4%B1ll%C4%B1%20filtreler%3C%2Ftext%3E%3Crect%20x%3D%22800%22%20y%3D%22625%22%20width%3D%22140%22%20height%3D%226%22%20rx%3D%223%22%20fill%3D%22%23e8c277%22%20opacity%3D%22.7%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E",
    "alt": "Bildirim İzi için temsili proje görseli",
    "href": "#project-bildirim"
  }
];

const root = document.documentElement;
const themeButton = document.getElementById('themeButton');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', dark ? 'Açık temaya geç' : 'Koyu temaya geç');
  themeButton.setAttribute('title', dark ? 'Açık temaya geç' : 'Koyu temaya geç');
  if (themeMeta) themeMeta.setAttribute('content', dark ? '#090d14' : '#f4f5f8');
}
function toggleTheme() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('nd-theme-v5', next); } catch (error) {}
  syncTheme();
}
themeButton.addEventListener('click', toggleTheme);
syncTheme();

const menu = document.getElementById('navigation');
const menuButton = document.getElementById('menuButton');
function closeMenu() {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Menüyü aç');
}
menuButton.addEventListener('click', () => {
  const next = !menu.classList.contains('open');
  menu.classList.toggle('open', next);
  menuButton.setAttribute('aria-expanded', String(next));
  menuButton.setAttribute('aria-label', next ? 'Menüyü kapat' : 'Menüyü aç');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !menuButton.contains(e.target)) closeMenu();
});

const workspace = document.getElementById('heroWorkspace');
const img = document.getElementById('workspaceImage');
const name = document.getElementById('workspaceName');
const desc = document.getElementById('workspaceDescription');
const number = document.getElementById('workspaceCounter');
const repoLink = document.getElementById('workspaceLink');
const previewButtons = document.querySelectorAll('[data-preview]');
let currentPreview = 0;
let imageTransition;

function setPreview(index) {
  if (!Number.isInteger(index) || index < 0 || index >= PREVIEWS.length) return;
  currentPreview = index;
  const p = PREVIEWS[index];
  window.clearTimeout(imageTransition);
  img.classList.add('switching');
  const finish = () => {
    img.src = p.image;
    img.alt = p.alt;
    img.classList.remove('switching');
  };
  // Small transition only for a visual change; content labels update instantly.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
  else imageTransition = window.setTimeout(finish, 135);
  name.textContent = p.title;
  desc.textContent = p.description;
  number.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(PREVIEWS.length).padStart(2, '0');
  repoLink.href = p.href;
  repoLink.target = p.href.startsWith('#') ? '_self' : '_blank';
  repoLink.setAttribute('aria-label', p.title + (p.href.startsWith('#') ? ' proje kartını aç' : ' GitHub projesini aç'));
  previewButtons.forEach(btn => {
    const selected = Number(btn.dataset.preview) === index;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
}
previewButtons.forEach(button => button.addEventListener('click', () => setPreview(Number(button.dataset.preview))));

// Desktop pointer: small decorative parallax, not essential to use.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  workspace.addEventListener('pointermove', event => {
    const r = workspace.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - r.left - r.width / 2) / (r.width / 2)));
    const y = Math.max(-1, Math.min(1, (event.clientY - r.top - r.height / 2) / (r.height / 2)));
    workspace.style.setProperty('--mouse-x', x.toFixed(2));
    workspace.style.setProperty('--mouse-y', y.toFixed(2));
  });
  workspace.addEventListener('pointerleave', () => {
    workspace.style.setProperty('--mouse-x', 0);
    workspace.style.setProperty('--mouse-y', 0);
  });
}

const galleryFilters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.project-card');
galleryFilters.forEach(btn => btn.addEventListener('click', () => {
  const selectedCategory = btn.dataset.filter;
  galleryFilters.forEach(filter => {
    const active = filter === btn;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  cards.forEach(card => {
    card.hidden = selectedCategory !== 'all' && !card.dataset.category.split(' ').includes(selectedCategory);
  });
}));

const FOCUS = {
  operations: {
    index: '01 / 02',
    title: 'Operasyonun içinde',
    description: 'Mağaza açılışı, ruhsatlandırma, abonelik ve resmi kurum işlemleri gibi farklı tarafları aynı takvimde buluşturan süreçleri takip ediyorum.',
    glyph: '⌘',
    tags: ['Resmi kurumlar', 'Ruhsat', 'Abonelikler', 'Koordinasyon']
  },
  products: {
    index: '02 / 02',
    title: 'Dijital araçların başında',
    description: 'Tekrarlayan belge işlemleri, e-posta takibi ve uzun kayıtların analizini kolaylaştıran küçük araçlar üzerinde çalışıyorum.',
    glyph: '✳',
    tags: ['PDF / OCR', 'Outlook / VBA', 'Android', 'Yerel yapay zeka']
  }
};
const focusButtons = document.querySelectorAll('[data-focus]');
function selectFocus(key) {
  const f = FOCUS[key];
  if (!f) return;
  document.getElementById('focusIndex').textContent = f.index;
  document.getElementById('focusTitle').textContent = f.title;
  document.getElementById('focusDescription').textContent = f.description;
  document.getElementById('focusGlyph').textContent = f.glyph;
  document.getElementById('focusTags').replaceChildren(...f.tags.map(tag => {
    const node = document.createElement('span');
    node.textContent = tag;
    return node;
  }));
  focusButtons.forEach(btn => {
    const selected = btn.dataset.focus === key;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
}
focusButtons.forEach(btn => btn.addEventListener('click', () => selectFocus(btn.dataset.focus)));

const projectTriggers = document.querySelectorAll('[data-dialog]');
let lastModalTrigger = null;
projectTriggers.forEach(trigger => trigger.addEventListener('click', () => {
  const dialog = document.getElementById(trigger.dataset.dialog);
  if (!dialog) return;
  lastModalTrigger = trigger;
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}));
document.querySelectorAll('.project-dialog').forEach(dialog => {
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => lastModalTrigger?.focus());
});

// Remember: unverified profiles must not be exposed with guessed URLs.
for (const [platform, candidate] of Object.entries(SOCIAL_URLS)) {
  if (!candidate) continue;
  try {
    const u = new URL(candidate);
    if (u.protocol !== 'https:') continue;
    const domain = u.hostname.replace(/^www\./, '').toLowerCase();
    if (platform === 'instagram' && domain !== 'instagram.com') continue;
    if (platform === 'youtube' && !['youtube.com', 'youtu.be'].includes(domain)) continue;
    if (u.pathname === '/') continue;
    const link = document.querySelector('[data-social="' + platform + '"]');
    if (link) { link.href = u.href; link.hidden = false; }
  } catch (error) { /* Invalid profile URL: do not show */ }
}

const progress = document.getElementById('scrollProgress');
let ticking = false;
function updateProgress() {
  const available = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (available > 0 ? Math.min(100, Math.max(0, window.scrollY / available * 100)) : 0) + '%';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateProgress); ticking = true; }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold:0.06, rootMargin:'0px 0px 34px 0px'});
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

// Quick keyboard access to preview 1–4, only outside text fields/dialogs.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  const tag = event.target && event.target.tagName;
  if (['INPUT','TEXTAREA','SELECT'].includes(tag) || document.querySelector('dialog[open]')) return;
  if (/^[1-4]$/.test(event.key)) setPreview(Number(event.key) - 1);
});
document.getElementById('year').textContent = String(new Date().getFullYear());