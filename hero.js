// The hero demo. Each theme is the same seven roles with different values.
{
  const names = ['background', 'text', 'text-accent', 'text-subdued', 'icon', 'border', 'border-subdued'];
  const themes = {
    lew: {
      light: ['#ffffff', '#120330', '#4b2bd6', '#584f6b', '#4b2bd6', '#120330', '#d9d5e2'],
      dark:  ['#120330', '#ffffff', '#c9bbff', '#c4bcd6', '#c9bbff', '#ffffff', '#493c69']
    },
    glossgenius: {
      light: ['#f1f7f7', '#26302f', '#26302f', '#5a6563', '#26302f', '#26302f', '#cdd8d7'],
      dark:  ['#18150e', '#ffffff', '#e9f2f1', '#b9b9b7', '#e9f2f1', '#e9f2f1', '#4a4943']
    },
    starbucks: { // from the project
      light: ['#ffffff', '#16251c', '#00754a', '#676767', '#00754a', '#00754a', '#e3e3e3'],
      dark:  ['#212121', '#ffffff', '#96ddb5', '#e3e3e3', '#96ddb5', '#96ddb5', '#484848']
    },
    doordash: {
      light: ['#ffffff', '#191919', '#d91400', '#606060', '#d91400', '#191919', '#e7e7e7'],
      dark:  ['#191919', '#ffffff', '#ff8b7a', '#c4c4c4', '#ff8b7a', '#ffffff', '#494949']
    },
    merchant: {
      light: ['#ffffff', '#191919', '#3a55d1', '#606060', '#3a55d1', '#3a55d1', '#e0e4f3'],
      dark:  ['#191919', '#ffffff', '#a9b9ff', '#c4c4c4', '#a9b9ff', '#a9b9ff', '#494949']
    }
  };
  const hero = document.getElementById('hero');
  const card = document.getElementById('card');
  const buttons = [...hero.querySelectorAll('[data-for]')];
  const value = name => hero.querySelector(`input[name=${name}]:checked`).value;

  function paint() {
    const values = themes[value('brand')][value('mode')];
    names.forEach((n, i) => hero.style.setProperty('--' + n, values[i]));
    buttons.forEach((b, i) => { b.querySelector('small').textContent = values[i]; });
  }
  function show(role) {
    if (role) card.dataset.show = role; else delete card.dataset.show;
    card.querySelectorAll('[data-role]').forEach(el => el.classList.toggle('on', el.dataset.role === role));
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.for === role)));
  }
  hero.addEventListener('change', paint);
  buttons.forEach(b => b.addEventListener('click', () =>
    show(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.for)));
  paint();
}
