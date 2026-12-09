const levels = ['province', 'regency', 'district', 'village'];
const directory = new URL('./assets/wilayah/', import.meta.url);

function fetchRegions(file) {
  return fetch(new URL(file, directory)).then((response) => {
    if (!response.ok) throw new Error('Data wilayah tidak tersedia.');
    return response.json();
  });
}

export function setupAreas(form) {
  const selects = levels.map((name) => form.elements.namedItem(name));
  const status = form.querySelector('#areas-status');
  const retry = form.querySelector('#retry-areas');
  const cache = new Map();
  let request = 0;

  function fill(select, entries) {
    const placeholder = select.options[0];
    select.replaceChildren(placeholder, ...entries.map(([code, label]) => new Option(label, code)));
    select.value = '';
    select.disabled = entries.length === 0;
  }

  function clearFrom(start) {
    for (const select of selects.slice(start)) {
      fill(select, []);
      select.removeAttribute('aria-invalid');
      form.querySelector('#' + select.name + '-error').hidden = true;
    }
  }

  async function load(parent) {
    const token = ++request;
    retry.hidden = true;
    status.textContent = 'Memuat daftar wilayah…';
    try {
      const file = parent ? `${parent}.json` : 'provinsi.json';
      if (!cache.has(file)) cache.set(file, await fetchRegions(file));
      if (token !== request) return;
      const data = cache.get(file);
      fill(selects[parent ? 1 : 0], parent ? data[parent] : data);
      status.textContent = '';
    } catch {
      if (token !== request) return;
      status.textContent = 'Daftar wilayah gagal dimuat.';
      retry.hidden = false;
    }
  }

  selects.forEach((select, index) => {
    select.addEventListener('change', () => {
      clearFrom(index + 1);
      if (index === 0) {
        if (select.value) load(select.value);
        else {
          request++;
          status.textContent = '';
          retry.hidden = true;
        }
      } else if (index < selects.length - 1 && select.value) {
        const shard = cache.get(`${selects[0].value}.json`);
        fill(selects[index + 1], shard[select.value] ?? []);
      }
    });
  });
  retry.addEventListener('click', () => load(selects[0].value));
  load('');

  return function readAreas() {
    return Object.fromEntries(selects.map((select) => [
      select.name,
      select.value ? select.selectedOptions[0].text.trim() : '',
    ]));
  };
}
