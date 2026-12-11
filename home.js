// The projects and navigation remain visible without JavaScript.
(function () {
  const menu = document.querySelector('.menu');
  const links = document.getElementById('links');
  const header = document.querySelector('.nav');
  const mobile = matchMedia('(max-width: 800px)');
  function toggle(open) {
    menu.hidden = !mobile.matches;
    menu.setAttribute('aria-expanded', String(open));
    links.hidden = mobile.matches && !open;
  }
  toggle(false);
  mobile.addEventListener('change', () => toggle(false));
  menu.addEventListener('click', () => toggle(links.hidden));
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) toggle(false);
  });
  document.addEventListener('focusin', (event) => {
    if (!header.contains(event.target)) toggle(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden && !links.hidden) {
      toggle(false);
      menu.focus();
    }
  });

  const choices = document.querySelector('.choices');
  const buttons = Array.from(choices.children);
  function select(current) {
    for (const button of buttons) {
      const project = document.getElementById(button.getAttribute('aria-controls'));
      project.hidden = button !== current;
      button.setAttribute('aria-pressed', String(button === current));
    }
  }
  for (const button of buttons) button.addEventListener('click', () => select(button));
  select(buttons[0]);
  choices.hidden = false;

  for (const demo of document.querySelectorAll('.demo')) {
    const button = demo.querySelector('.try');
    const views = demo.querySelectorAll('.sample, .try span');
    button.addEventListener('click', () => {
      for (const view of views) view.hidden = !view.hidden;
    });
    button.hidden = false;
  }
})();
