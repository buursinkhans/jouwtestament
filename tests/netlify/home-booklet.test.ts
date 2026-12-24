import assert from 'node:assert/strict';
import { test } from 'node:test';
import { firstPageOf, isPageVisible, leafTransform } from '../../src/lib/book-reader.ts';
import { errorText } from '../../src/lib/buy-test.ts';
import { bookPages, bookSpreads } from '../../src/data/bookPages.ts';

const total = bookPages.length + 2; // plus the cover and the inside of the cover
const visible = (current: number, single: boolean) =>
  Array.from({ length: total }, (_, page) => page).filter((page) => isPageVisible(page, current, single));

test('wide screens show two facing pages, phones show one', () => {
  assert.deepEqual(visible(0, false), [0]);
  assert.deepEqual(visible(2, false), [1, 2]);
  assert.deepEqual(visible(10, false), [9, 10]);
  assert.deepEqual(visible(5, true), [5]);
});

test('every page is reachable: the spreads cover all pages', () => {
  assert.equal(Math.ceil((total - 1) / 2), bookSpreads.length - 1);
  assert.deepEqual(bookSpreads.map((_, spread) => firstPageOf(spread)), [0, 2, 3, 5, 7, 9]);
});

test('turned leaves lie on the left, the others on the right', () => {
  assert.match(leafTransform(0, 1, 6), /-180deg/);
  assert.match(leafTransform(1, 1, 6), /rotateY\(0deg\)/);
});

test('error messages tell what to do', () => {
  assert.match(errorText(400), /e-mailadres/);
  assert.match(errorText(429), /minuut/);
  assert.match(errorText(503), /later/);
});
