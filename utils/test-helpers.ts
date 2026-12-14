import { expect, type Page } from '@playwright/test';

/**
 * Reloads the page without waiting for the (slow) "load" event, retrying if the browser aborts the
 * navigation. Callers should follow up with a web-first assertion on the page content.
 */
export async function reloadPage(page: Page): Promise<void> {
  await expect(async () => {
    await page.reload({ waitUntil: 'commit', timeout: 20_000 });
  }).toPass({ timeout: 45_000 });
}

/** Parses the first "$12.34" style amount found in a string. */
export function parseMoney(text: string): number {
  const match = text.match(/\$\s*([\d,]+\.\d{2})/);
  if (!match) {
    throw new Error(`Could not find a money amount in "${text}"`);
  }
  return Number(match[1].replace(/,/g, ''));
}

export function roundCents(value: number): number {
  return Math.round(value * 100) / 100;
}

export function sumMoney(values: readonly number[]): number {
  return roundCents(values.reduce((total, value) => total + value, 0));
}
