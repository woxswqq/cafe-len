import type { MenuCategory, MenuCategoryId, MenuItem } from '../data/cafeData';

/**
 * Formats integer ruble prices with non-breaking spaces and the ruble sign:
 * e.g., 1190 -> "1\u00A0190\u00A0₽"
 */
export function formatPriceRub(price: number): string {
  const safe = Math.max(0, Math.round(price));
  const formatted = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${formatted}\u00A0₽`;
}

/**
 * Filters menu items by active category and optional signature-only flag.
 */
export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategoryId,
  onlySignature: boolean,
): MenuItem[] {
  return items.filter((item) => {
    if (item.category !== category) {
      return false;
    }
    if (onlySignature && !item.isSignature) {
      return false;
    }
    return true;
  });
}

/**
 * Counts items inside a specific category (respecting the signature filter).
 */
export function getCategoryCount(
  items: MenuItem[],
  category: MenuCategoryId,
  onlySignature: boolean,
): number {
  return filterMenuItems(items, category, onlySignature).length;
}

/**
 * Returns the Russian display label for a menu category ID.
 */
export function getCategoryLabel(
  categories: MenuCategory[],
  categoryId: MenuCategoryId,
): string {
  return categories.find((c) => c.id === categoryId)?.label ?? '';
}

/**
 * Counts how many total signature items exist in a category so the UI can show
 * helpful feedback when switching filters.
 */
export function hasSignatureItemsInCategory(
  items: MenuItem[],
  category: MenuCategoryId,
): boolean {
  return items.some((item) => item.category === category && Boolean(item.isSignature));
}
