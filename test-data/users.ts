import { env } from '../config/environment';

export type UserKey = 'standard' | 'lockedOut' | 'problem' | 'performanceGlitch' | 'error' | 'visual';

export interface TestUser {
  key: UserKey;
  username: string;
  password: string;
  description: string;
}

/**
 * Accounts published on the SauceDemo login page ("Accepted usernames are").
 * They all share one public password.
 */
export const users: Record<UserKey, TestUser> = {
  standard: { key: 'standard', username: 'standard_user', password: env.password, description: 'Baseline user' },
  lockedOut: { key: 'lockedOut', username: 'locked_out_user', password: env.password, description: 'Blocked at login' },
  problem: { key: 'problem', username: 'problem_user', password: env.password, description: 'Account intended to show UI/functional issues' },
  performanceGlitch: { key: 'performanceGlitch', username: 'performance_glitch_user', password: env.password, description: 'Account with delayed responses' },
  error: { key: 'error', username: 'error_user', password: env.password, description: 'Account intended to trigger errors' },
  visual: { key: 'visual', username: 'visual_user', password: env.password, description: 'Account intended for visual testing' },
};

/** Accounts that are expected to be able to sign in (everything except the locked-out user). */
export const loginCapableUsers: readonly TestUser[] = Object.values(users).filter((u) => u.key !== 'lockedOut');
