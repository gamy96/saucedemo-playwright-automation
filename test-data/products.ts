export interface Product {
  name: string;
  /** Slug used by SauceDemo in data-test attributes, e.g. add-to-cart-<slug>. */
  slug: string;
  price: number;
  /** Numeric id used in /inventory-item.html?id=<id>. */
  detailsId: number;
}

export const catalog = {
  backpack: { name: 'Sauce Labs Backpack', slug: 'sauce-labs-backpack', price: 29.99, detailsId: 4 },
  bikeLight: { name: 'Sauce Labs Bike Light', slug: 'sauce-labs-bike-light', price: 9.99, detailsId: 0 },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', slug: 'sauce-labs-bolt-t-shirt', price: 15.99, detailsId: 1 },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', slug: 'sauce-labs-fleece-jacket', price: 49.99, detailsId: 5 },
  onesie: { name: 'Sauce Labs Onesie', slug: 'sauce-labs-onesie', price: 7.99, detailsId: 2 },
  redTShirt: { name: 'Test.allTheThings() T-Shirt (Red)', slug: 'test.allthethings()-t-shirt-(red)', price: 15.99, detailsId: 3 },
} as const satisfies Record<string, Product>;

export const allProducts: readonly Product[] = Object.values(catalog);
export const PRODUCT_COUNT = allProducts.length;
