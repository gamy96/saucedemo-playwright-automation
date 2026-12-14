/** Error and confirmation texts as displayed by SauceDemo. */
export const messages = {
  login: {
    mismatch: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    protectedPage: /Epic sadface: You can only access .* when you are logged in\./,
  },
  checkout: {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
    orderComplete: 'Thank you for your order!',
  },
} as const;
