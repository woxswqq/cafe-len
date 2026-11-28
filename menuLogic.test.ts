import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';
import {
  filterMenuItems,
  formatPriceRub,
  getCategoryCount,
  getCategoryLabel,
  hasSignatureItemsInCategory,
} from './menuLogic';

test('formatPriceRub uses non-breaking spaces and ruble currency symbol', () => {
  assert.equal(formatPriceRub(340), '340\u00A0₽');
  assert.equal(formatPriceRub(1190), '1\u00A0190\u00A0₽');
  assert.equal(formatPriceRub(2890), '2\u00A0890\u00A0₽');
  assert.equal(formatPriceRub(-10), '0\u00A0₽');
});

test('all 6 user-requested menu categories exist in exact order and have dishes', () => {
  const labels = MENU_CATEGORIES.map((c) => c.label);
  assert.deepEqual(labels, [
    'Салаты',
    'Закуски',
    'Супы',
    'Основные блюда',
    'Десерты',
    'Напитки',
  ]);

  for (const category of MENU_CATEGORIES) {
    const count = getCategoryCount(MENU_ITEMS, category.id, false);
    assert.ok(count >= 3, `Expected at least 3 dishes in category ${category.label}`);
    assert.equal(
      hasSignatureItemsInCategory(MENU_ITEMS, category.id),
      true,
      `Expected at least 1 signature item in category ${category.label}`,
    );
  }
});

test('filterMenuItems filters by category and signature toggle accurately', () => {
  const allMains = filterMenuItems(MENU_ITEMS, 'mains', false);
  const sigMains = filterMenuItems(MENU_ITEMS, 'mains', true);

  assert.ok(allMains.length > sigMains.length);
  assert.ok(sigMains.every((item) => item.category === 'mains' && item.isSignature));
  assert.ok(
    allMains.some((item) => item.name.toLowerCase().includes('брискет')),
    'Mains should include signature brisket',
  );
  assert.ok(
    filterMenuItems(MENU_ITEMS, 'soups', false).some((item) =>
      item.name.toLowerCase().includes('рамен'),
    ),
    'Soups should include ramen',
  );
});

test('getCategoryLabel returns matching Russian title', () => {
  assert.equal(getCategoryLabel(MENU_CATEGORIES, 'drinks'), 'Напитки');
  assert.equal(getCategoryLabel(MENU_CATEGORIES, 'mains'), 'Основные блюда');
});
