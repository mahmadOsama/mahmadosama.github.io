const languageToggle = document.querySelector('.language-toggle');
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const translatedNodes = [];
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  if (node.parentElement.closest('script, style, svg, [aria-hidden="true"]')) continue;
  const original = node.textContent;
  const key = original.trim();
  if (arabicTranslations[key]) translatedNodes.push({ node, original, key });
}

function applyLanguage(language) {
  const arabic = language === 'ar';
  clearTimeout(typingTimer);
  document.documentElement.lang = language;
  document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  for (const entry of translatedNodes) {
    entry.node.textContent = arabic
      ? entry.original.replace(entry.key, arabicTranslations[entry.key])
      : entry.original;
  }
  characters = Array.from(title.textContent);
  index = 0;
  typed.textContent = '';
  typingTimer = setTimeout(typeNext, 350);
  languageToggle.textContent = arabic ? 'English' : 'عربي';
  languageToggle.setAttribute('aria-label', arabic ? 'Switch to English' : 'التبديل إلى العربية');
  languageToggle.lang = arabic ? 'en' : 'ar';
  document.title = arabic
    ? 'محمد أسامة إبراهيم — مطوّر ويب متكامل'
    : 'Mohammad Osama Ibrahim — Full Stack Developer';
  document.querySelector('meta[name="description"]').content = arabic
    ? 'محمد أسامة إبراهيم، مطوّر ويب متكامل من عمّان. تعرّف على مشاريعي ومهاراتي وخبراتي.'
    : 'Mohammad Osama Ibrahim, junior full stack developer in Amman, Jordan. Explore his web development work and selected university projects.';
  document.querySelector('.brand').setAttribute('aria-label', arabic ? 'محمد أسامة إبراهيم، الصفحة الرئيسية' : 'Mohammad Osama Ibrahim, home');
  document.querySelector('nav').setAttribute('aria-label', arabic ? 'التنقّل الرئيسي' : 'Main navigation');
  themeToggle.setAttribute('aria-label', arabic ? 'الوضع الداكن' : 'Dark mode');
  updateTheme(document.documentElement.dataset.theme);
  document.querySelector('.hero-art img').alt = arabic ? 'محمد أسامة إبراهيم' : 'Mohammad Osama Ibrahim';
  document.querySelectorAll('.project-row a[aria-label]').forEach(link => {
    if (!link.dataset.englishLabel) link.dataset.englishLabel = link.getAttribute('aria-label');
    link.setAttribute('aria-label', arabic ? 'عرض كود ' + link.closest('article').querySelector('h3').textContent : link.dataset.englishLabel);
  });
  scheduleNavigation();
}

let initialLanguage = 'en';
try {
  if (localStorage.getItem('portfolio-language') === 'ar') initialLanguage = 'ar';
} catch {}
applyLanguage(initialLanguage);
languageToggle.hidden = false;
languageToggle.addEventListener('click', () => {
  const language = document.documentElement.lang === 'ar' ? 'en' : 'ar';
  applyLanguage(language);
  try { localStorage.setItem('portfolio-language', language); } catch {}
});
