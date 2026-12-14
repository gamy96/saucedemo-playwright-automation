import { expect } from '@playwright/test';

function compare<T extends string | number>(a: T, b: T): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Asserts that a list is sorted in the given direction, with a readable failure message. */
export function expectSorted<T extends string | number>(
  actual: readonly T[],
  direction: 'asc' | 'desc',
  label: string,
): void {
  const expected = [...actual].sort(compare);
  if (direction === 'desc') expected.reverse();
  expect(actual, `${label} should be sorted ${direction === 'asc' ? 'ascending' : 'descending'}`).toEqual(expected);
}

/** Compares two money values to the cent. */
export function expectMoney(actual: number, expected: number, label: string): void {
  expect(actual, label).toBeCloseTo(expected, 2);
}
