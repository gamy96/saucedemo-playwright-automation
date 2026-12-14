export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/** Synthetic customer data. Never use real personal data in tests. */
export const defaultCustomer: Customer = {
  firstName: 'Gamy',
  lastName: 'Tester',
  postalCode: '12345',
};
