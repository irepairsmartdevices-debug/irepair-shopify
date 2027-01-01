(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  const devices = nav.querySelector('.device-menu');
  const summary = devices.querySelector('summary');
  const options = devices.querySelector('.device-options');

  // Mirror the section's current order, titles and photography in the home menu.
  function syncDevices() {
    const cards = document.querySelectorAll('#devices .device');
    if (!cards.length) return;
    const links = Array.from(cards, card => {
      const link = document.createElement('a');
      const label = card.dataset.device;
      link.dataset.quote = '';
      link.dataset.device = label;
      link.href = '?device=' + encodeURIComponent(label) + '#quote';
      const image = card.querySelector('img').cloneNode();
      image.alt = '';
      image.width = image.height = 36;
      link.append(image, label);
      return link;
    });
    options.replaceChildren(...links);
  }
  syncDevices();
  document.addEventListener('shopify:section:load', syncDevices);

  function toggleMenu(open) {
    if (!open) devices.open = false;
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  matchMedia('(max-width: 980px)').addEventListener('change', () => toggleMenu(false));
  document.addEventListener('focusin', event => {
    if (!devices.contains(event.target)) devices.open = false;
    if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (devices.open) {
      devices.open = false;
      summary.focus();
    } else if (nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.contains(event.target) || summary.contains(event.target)) return;
    const fromDevices = options.contains(event.target);
    // Return focus to a visible control when the quote closes.
    if (fromDevices) (nav.classList.contains('open') ? menu : summary).focus();
    toggleMenu(false);
    const trigger = event.target.closest('[data-quote]');
    const dialog = document.querySelector('#quote');
    if (!trigger || !dialog?.showModal) return;
    event.preventDefault();
    const device = dialog.querySelector('#device');
    const issue = dialog.querySelector('#issue');
    if (!device) {
      const url = new URL(dialog.querySelector('.another').href);
      if (trigger.dataset.device) url.searchParams.set('device', trigger.dataset.device);
      location.assign(url);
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
      const requested = new URLSearchParams(location.search).get('device');
      const device = dialog.querySelector('#device');
      if (requested && location.hash === '#quote') {
        const match = Array.from(device.options).find(option => option.value === requested);
        device.value = match ? match.value : 'Other device';
      }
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
