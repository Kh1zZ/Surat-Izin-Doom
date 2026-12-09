import assert from 'node:assert/strict';
import test from 'node:test';
import { formatJakartaDate, LETTER_FONT_SIZE, setJpegPrintDensity, validateLetter, wrapText } from '../letter.mjs';

const valid = {
  name: '  Dewi  ', age: '0', occupation: 'Pelajar', address: 'Jl. Kenanga No. 2', days: '1',
  province: '  DKI Jakarta ', regency: 'Kota Adm.  Jakarta Selatan', district: 'Jagakarsa', village: 'Cipedak',
};

test('requires all five values and accepts inclusive integer boundaries', () => {
  const { data, errors } = validateLetter(valid);
  assert.deepEqual(errors, {});
  assert.equal(data.name, 'Dewi');
  assert.equal(data.age, 0);
  assert.equal(data.days, 1);
  assert.equal(data.address, 'Jl. Kenanga No. 2, Cipedak, Jagakarsa, Kota Adm. Jakarta Selatan, DKI Jakarta');
  assert.deepEqual(validateLetter({ ...valid, age: '130' }).errors, {});
  assert.equal(Object.keys(validateLetter({}).errors).length, 9);
  assert.ok(validateLetter({ ...valid, village: '' }).errors.village);
  assert.ok(validateLetter({ ...valid, province: ' '.repeat(3) }).errors.province);
  assert.ok(validateLetter({ ...valid, district: 'a'.repeat(81) }).errors.district);
});

test('sets body text to 12 typographic points at A4 print size', () => {
  assert.ok(Math.abs(LETTER_FONT_SIZE * 210 / 700 * 72 / 25.4 - 12) < 0.001);
});

test('rejects fractions, unsafe values, and out-of-range ages', () => {
  for (const age of ['-1', '131', '2.5', '1e2']) {
    assert.ok(validateLetter({ ...valid, age }).errors.age);
  }
  for (const days of ['0', '1.5', '9007199254740992']) {
    assert.ok(validateLetter({ ...valid, days }).errors.days);
  }
});

test('wraps long values without clipping or dropping letters', () => {
  const measure = (value) => [...value].length;
  assert.deepEqual(wrapText('Dewi Lestari', 8, measure), ['Dewi', 'Lestari']);
  assert.deepEqual(wrapText('ABCDEFGHI', 4, measure), ['ABCD', 'EFGH', 'I']);
  assert.deepEqual(wrapText('a\nb', 8, measure), ['a', 'b']);
});

test('formats the date at Jakarta midnight', () => {
  assert.equal(formatJakartaDate(new Date('2026-12-08T17:00:00Z')), '9 Desember 2026');
});

test('writes the A4 print density with or without an existing JFIF header', () => {
  const image = Uint8Array.of(255, 216, 255, 217);
  const marked = setJpegPrintDensity(image);
  assert.deepEqual([...marked.slice(2, 20)], [255, 224, 0, 16, 74, 70, 73, 70, 0, 1, 1, 2, 0, 100, 0, 100, 0, 0]);
  assert.deepEqual([...marked.slice(-2)], [255, 217]);
  marked[13] = 1;
  marked[15] = 96;
  assert.equal(setJpegPrintDensity(marked).length, marked.length);
  assert.deepEqual([...marked.slice(13, 18)], [2, 0, 100, 0, 100]);
});
