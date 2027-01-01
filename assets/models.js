(() => {
  const normalize = value => value.toLowerCase().replaceAll('+', 'plus').replace(/[^a-z0-9]/g, '');

  function setup(directory) {
    if (directory.dataset.ready) return;
    directory.dataset.ready = 'true';
    const search = directory.querySelector('input');
    const filter = directory.querySelector('select');
    const summary = directory.querySelector('.model-summary');
    const count = summary.querySelector('[role=status]');
    const clear = summary.querySelector('button');
    const empty = directory.querySelector('.model-empty');
    const sections = directory.querySelectorAll('.model-series');
    const cards = Array.from(directory.querySelectorAll('.model-card'), card => {
      const { shop, group, numbers } = card.dataset;
      const names = [normalize(shop)];
      if (numbers) {
        names.push(...numbers.toLowerCase().split(' '));
        if (shop.startsWith('iPhone SE')) names.push('iphonese' + group);
      }
      return { card, group, names };
    });

    for (const group of new Set(cards.map(item => item.group))) {
      filter.add(new Option(group, group));
    }

    function update() {
      let query = normalize(search.value);
      // Accept both the short model name and a name prefixed with its manufacturer.
      if (directory.dataset.models === 'iphone') query = query.replace(/^apple/, '');
      if (directory.dataset.models === 'samsung') query = query.replace(/^samsung/, '');
      if (directory.dataset.models === 'motorola') query = query.replace(/^motorola/, '');
      let visible = 0;
      for (const {card, group, names} of cards) {
        const matches = (!filter.value || group === filter.value) && names.some(name => name.includes(query));
        card.hidden = !matches;
        if (matches) visible++;
      }
      for (const section of sections) {
        section.hidden = !section.querySelector('.model-card:not([hidden])');
      }
      count.textContent = visible + (visible === 1 ? ' model' : ' models');
      clear.hidden = !search.value && !filter.value;
      empty.hidden = visible !== 0;
    }

    search.addEventListener('input', update);
    filter.addEventListener('change', update);
    clear.addEventListener('click', () => {
      search.value = filter.value = '';
      update();
      search.focus();
    });
    directory.querySelector('.model-filters').hidden = summary.hidden = false;
    // If an external reference image changes, keep the model name and link usable.
    for (const image of directory.querySelectorAll('.model-card img')) {
      const hideMissing = () => image.remove();
      image.addEventListener('error', hideMissing);
      if (image.complete && !image.naturalWidth) hideMissing();
    }
    update();
  }

  const init = root => root.querySelectorAll('[data-models]').forEach(setup);
  init(document);
  document.addEventListener('shopify:section:load', event => init(event.target));
})();
