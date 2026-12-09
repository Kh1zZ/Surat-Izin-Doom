import { createLetterImage, drawLetter, validateLetter } from './letter.mjs';
import { setupAreas } from './areas.mjs';

const form = document.querySelector('#letter-form');
const submit = form.querySelector('button[type="submit"]');
const template = document.querySelector('#template');
const previewStage = document.querySelector('#preview-stage');
const previewTitle = document.querySelector('#preview-title');
const status = document.querySelector('#preview-status');
const actions = document.querySelector('#download-actions');
const download = document.querySelector('#download');
const openImage = document.querySelector('#open-image');
const generateError = document.querySelector('#generate-error');
const fields = [...form.querySelectorAll('input, textarea, select')];
const readAreas = setupAreas(form);

let currentUrl;
let currentImage;
let revision = 0;

function setFieldError(field, message) {
  const error = document.getElementById(field.getAttribute('aria-describedby'));
  error.textContent = message ?? '';
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

function clearPreview() {
  currentImage?.remove();
  currentImage = undefined;
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = undefined;
  download.removeAttribute('href');
  openImage.removeAttribute('href');
  actions.hidden = true;
  template.hidden = false;
}

form.addEventListener('input', (event) => {
  revision++;
  if (event.target.hasAttribute('aria-invalid')) setFieldError(event.target);
  generateError.hidden = true;
  if (currentUrl || submit.disabled) {
    clearPreview();
    status.textContent = 'Data berubah. Buat surat lagi untuk memperbarui hasil.';
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  const { data, errors } = validateLetter({ ...Object.fromEntries(new FormData(form)), ...readAreas() });
  fields.forEach((field) => setFieldError(field, errors[field.name]));
  if (Object.keys(errors).length) {
    const firstInvalid = fields.find((field) => errors[field.name] && !field.disabled);
    (firstInvalid ?? form.querySelector('#retry-areas:not([hidden])') ?? form.elements.province).focus();
    return;
  }

  const requestedRevision = revision;
  let pendingUrl;
  submit.disabled = true;
  generateError.hidden = true;
  status.textContent = 'Sedang membuat surat…';

  try {
    const blob = await createLetterImage(data);
    if (requestedRevision !== revision) return;

    pendingUrl = URL.createObjectURL(blob);
    const image = new Image(2100, 2970);
    image.alt = 'Surat parodi Klinik Castle Doom yang siap diunduh';
    image.src = pendingUrl;
    await image.decode();
    if (requestedRevision !== revision) return;

    clearPreview();
    currentUrl = pendingUrl;
    pendingUrl = undefined;
    currentImage = image;
    template.hidden = true;
    previewStage.append(image);
    download.href = currentUrl;
    openImage.href = currentUrl;
    actions.hidden = false;
    status.textContent = 'Surat siap diunduh.';
    previewTitle.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    previewTitle.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
  } catch {
    if (requestedRevision === revision) {
      status.textContent = currentUrl ? 'Surat sebelumnya masih tersedia.' : 'Isi data pasien untuk membuat surat.';
      generateError.textContent = 'JPEG gagal dibuat. Coba buat surat lagi.';
      generateError.hidden = false;
    }
  } finally {
    if (pendingUrl) URL.revokeObjectURL(pendingUrl);
    submit.disabled = false;
  }
});

try {
  drawLetter(template);
} catch {
  template.hidden = true;
}
