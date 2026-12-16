import { waterProducts } from './waterProducts.js';
import { arecaProducts } from './arecaProducts.js';
import { bagasseProducts } from './bagasseProducts.js';
import { bioAndPaperProducts } from './bioPaperProducts.js';
import { cupsProducts } from './cupsProducts.js';
import { foodPackagingProducts } from './foodPackagingProducts.js';
import { bakeryCutleryHouseholdProducts } from './bakeryCutleryHouseholdProducts.js';

export const allProducts = [
  ...waterProducts,
  ...arecaProducts,
  ...bagasseProducts,
  ...bioAndPaperProducts,
  ...cupsProducts,
  ...foodPackagingProducts,
  ...bakeryCutleryHouseholdProducts,
];

export function getProductBySlug(categorySlug, productSlug) {
  return allProducts.find(
    (p) => p.categoryId === categorySlug && p.slug === productSlug
  );
}

export function getProductsByCategory(categoryId) {
  return allProducts.filter((p) => p.categoryId === categoryId);
}

export function getRelatedProducts(product) {
  if (!product?.relatedIds?.length) return [];
  return product.relatedIds
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);
}
