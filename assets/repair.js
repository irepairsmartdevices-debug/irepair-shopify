(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  const devices = nav.querySelector('.device-menu');
  const summary = devices.querySelector('summary');
  const options = devices.querySelector('.device-options');
  const phones = options.querySelector('.phone-menu');
  const phoneToggle = phones.querySelector('summary');

  // Use the same links and photos as the merchant's home page cards.
  function syncDevices() {
    const cards = document.querySelectorAll('#devices .device');
    if (!cards.length) return;
    const links = Array.from(cards, card => {
      const image = card.querySelector('img').cloneNode();
      image.alt = '';
      image.width = image.height = 36;
      if (card.hasAttribute('data-choose-brand')) {
        phoneToggle.querySelector('img').replaceWith(image);
        return phones;
      }
      const link = document.createElement('a');
      link.dataset.shop = card.dataset.shop;
      link.href = card.getAttribute('href');
      link.append(image, card.dataset.shop);
      return link;
    });
    options.replaceChildren(...links);
  }
  syncDevices();
  document.addEventListener('shopify:section:load', syncDevices);

  function closeDevices() {
    phones.open = false;
    devices.open = false;
  }
  function toggleMenu(open) {
    if (!open) closeDevices();
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  devices.addEventListener('toggle', () => {
    if (!devices.open) phones.open = false;
    options.scrollTop = 0;
  });
  matchMedia('(max-width: 980px)').addEventListener('change', () => toggleMenu(false));
  document.addEventListener('focusin', event => {
    if (!phones.contains(event.target)) phones.open = false;
    if (!devices.contains(event.target)) closeDevices();
    if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (phones.open) {
      phones.open = false;
      phoneToggle.focus();
    } else if (devices.open) {
      devices.open = false;
      summary.focus();
    } else if (nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.contains(event.target) || event.target.closest('.device-menu summary')) return;
    if (options.contains(event.target) && !event.target.closest('a')) return;
    toggleMenu(false);
    const chooser = document.querySelector('#phone-shop');
    if (chooser?.showModal && event.target.closest('[data-choose-brand]')) {
      event.preventDefault();
      chooser.showModal();
      return;
    }
    if (chooser && (event.target === chooser || event.target.closest('#phone-shop .close'))) {
      chooser.close();
      return;
    }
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
    if (trigger.dataset.service) issue.value = trigger.dataset.service;
    dialog.showModal();
    dialog.scrollTop = 0;
    (device.value ? dialog.querySelector('#model') : device).focus();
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
