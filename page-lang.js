// AR/EN switch for the download pages: Arabic is in the HTML, English sits in data-en.
(() => {
  const button = document.getElementById('langToggle');
  if (!button) return;
  const items = [...document.querySelectorAll('[data-en]')].map((el) => ({ el, ar: el.textContent, en: el.dataset.en }));
  const titles = { ar: document.title, en: document.documentElement.dataset.titleEn };
  button.addEventListener('click', () => {
    const lang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = titles[lang];
    button.textContent = lang === 'ar' ? 'EN' : 'عربي';
    items.forEach((item) => { item.el.textContent = item[lang]; });
  });
})();
