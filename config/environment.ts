import dotenv from 'dotenv';

dotenv.config();

/**
 * Centralised, typed access to environment configuration.
 * Defaults point at the public SauceDemo site so the project works out of the box.
 */
export const env = {
  baseUrl: (process.env.BASE_URL ?? 'https://www.saucedemo.com').replace(/\/+$/, ''),
  /** Shared password published on the SauceDemo login page (not a secret). */
  password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
  isCI: Boolean(process.env.CI),
  headless: process.env.HEADED !== 'true',
} as const;
