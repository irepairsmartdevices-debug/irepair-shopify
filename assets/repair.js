(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
    const trigger = event.target.closest('[data-quote]');
    const dialog = document.querySelector('#quote');
    if (!trigger || !dialog?.showModal) return;
    event.preventDefault();
    const device = dialog.querySelector('#device');
    const issue = dialog.querySelector('#issue');
    if (!device) {
      location.assign(dialog.querySelector('.another').href);
      return;
    }
    if (trigger.dataset.device && trigger.dataset.device !== device.value) {
      if (device.value) {
        dialog.querySelector('#model').value = '';
        dialog.querySelector('#description').value = '';
        issue.value = '';
      }
      device.value = trigger.dataset.device;
    }
    if (issue && trigger.dataset.service) issue.value = trigger.dataset.service;
    dialog.showModal();
    dialog.scrollTop = 0;
    if (device) (device.value ? dialog.querySelector('#model') : device).focus();
  });

  // Without JavaScript the same contact form is visible inline.
  function setupQuote() {
    const dialog = document.querySelector('#quote');
    if (!dialog?.showModal || dialog.dataset.ready) return;
    dialog.dataset.ready = 'true';
    dialog.removeAttribute('open');
    const close = dialog.querySelector('.close');
    close.hidden = false;
    close.onclick = () => dialog.close();
    dialog.onclick = event => {
      if (event.target === dialog) dialog.close();
    };
    const problem = dialog.querySelector('#problem');
    const reply = dialog.querySelector('#reply');
    if (problem) {
      const next = dialog.querySelector('.next');
      const back = dialog.querySelector('.back');
      const recap = dialog.querySelector('.recap');
      next.hidden = back.hidden = recap.hidden = false;
      reply.hidden = true;
      const showStep = (second) => {
        reply.hidden = !second;
        problem.hidden = second;
        dialog.scrollTop = 0;
        if (dialog.open) {
          dialog.querySelector(second ? '#customer-name' : '#device').focus();
        }
      };
      next.onclick = () => {
        for (const field of problem.elements) {
          if (!field.reportValidity()) return;
        }
        recap.textContent = ['device', 'model', 'issue']
          .map(id => document.getElementById(id).value.trim())
          .filter(Boolean).join(' · ');
        showStep(true);
      };
      problem.onkeydown = event => {
        if (event.key === 'Enter' && event.target.tagName === 'INPUT') {
          event.preventDefault();
          next.click();
        }
      };
      back.onclick = () => showStep(false);
      dialog.addEventListener('close', () => showStep(false));
    }
    if (dialog.querySelector('.success, .errors') || ['#quote', '#RepairForm'].includes(location.hash)) {
      dialog.showModal();
    }
  }
  setupQuote();
  document.addEventListener('shopify:section:load', setupQuote);
})();
