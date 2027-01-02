(() => {
  const normalize = value => value.toLowerCase().replaceAll('+', 'plus').replace(/[^a-z0-9]/g, '');

  function setup(directory) {
    if (directory.dataset.ready) return;
    directory.dataset.ready = 'true';
    const search = directory.querySelector('input');
    const filter = directory.querySelector('select');
    const picker = directory.querySelector('.series-picker');
    const change = picker?.querySelector('.series-change');
    let selected = filter?.value || '';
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

    const groups = new Map();
    for (const {group} of cards) groups.set(group, (groups.get(group) || 0) + 1);
    if (filter) {
      for (const group of groups.keys()) filter.add(new Option(group, group));
    }

    // The series list and counts come from the same cards as the model search.
    const choices = new Map();
    if (picker) {
      const list = picker.querySelector('.series-list');
      const addChoice = (group, label, total) => {
        const button = document.createElement('button');
        const size = document.createElement('span');
        button.type = 'button';
        button.className = 'series-choice';
        size.textContent = total;
        size.setAttribute('aria-hidden', 'true');
        button.append(label, size);
        choices.set(group, button);
        list.append(button);
        button.addEventListener('click', () => {
          selected = group;
          search.value = '';
          picker.classList.add('series-chosen');
          update();
          // On narrow screens, replace the list with a way back to it.
          if (change.offsetWidth) change.focus({preventScroll: true});
          const tools = directory.querySelector('.model-tools');
          const top = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
          if (tools.getBoundingClientRect().top < top) tools.scrollIntoView({block: 'start'});
        });
      };
      addChoice('', 'All series', cards.length);
      for (const [group, total] of groups) {
        const series = group.replace(/^Galaxy /, '');
        const label = series.endsWith(' models')
          ? series[0].toUpperCase() + series.slice(1)
          : series + ' Series';
        addChoice(group, label, total);
      }
      change.addEventListener('click', () => {
        picker.classList.remove('series-chosen');
        choices.get(selected).focus();
      });
      picker.hidden = false;
    }

    function update() {
      let query = normalize(search.value);
      // Accept both the short model name and a name prefixed with its manufacturer.
      if (directory.dataset.models === 'iphone') query = query.replace(/^apple/, '');
      if (directory.dataset.models === 'samsung') query = query.replace(/^samsung/, '');
      if (directory.dataset.models === 'motorola') query = query.replace(/^motorola/, '');
      let visible = 0;
      for (const {card, group, names} of cards) {
        const matches = (!selected || group === selected) && names.some(name => name.includes(query));
        card.hidden = !matches;
        if (matches) visible++;
      }
      for (const section of sections) {
        section.hidden = !section.querySelector('.model-card:not([hidden])');
      }
      count.textContent = visible + (visible === 1 ? ' model' : ' models');
      for (const [group, button] of choices) {
        button.setAttribute('aria-pressed', String(group === selected));
      }
      if (picker) change.querySelector('strong').textContent = choices.get(selected).firstChild.textContent;
      clear.hidden = !search.value && !selected;
      empty.hidden = visible !== 0;
    }

    search.addEventListener('input', () => {
      if (picker && search.value) picker.classList.add('series-chosen');
      update();
    });
    filter?.addEventListener('change', () => {
      selected = filter.value;
      update();
    });
    clear.addEventListener('click', () => {
      search.value = selected = '';
      if (filter) filter.value = '';
      picker?.classList.remove('series-chosen');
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
