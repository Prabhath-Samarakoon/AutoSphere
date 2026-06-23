/**
 * Reusable validation functions for the application forms.
 */

/**
 * Validates an email address.
 * @param {string} email
 * @returns {string} Error message or empty string if valid.
 */
export function validateEmail(email) {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address';
  }
  return '';
}

/**
 * Validates a password.
 * @param {string} password
 * @returns {string} Error message or empty string if valid.
 */
export function validatePassword(password) {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  return '';
}

/**
 * Validates a full name.
 * @param {string} name
 * @returns {string} Error message or empty string if valid.
 */
export function validateFullName(name) {
  if (!name || name.trim() === '') {
    return 'Full Name is required';
  }
  if (name.trim().length < 3) {
    return 'Name must be at least 3 characters';
  }
  return '';
}

/**
 * Validates a phone number.
 * @param {string} phone
 * @returns {string} Error message or empty string if valid.
 */
export function validatePhone(phone) {
  if (!phone || phone.trim() === '') {
    return 'Phone number is required';
  }
  // Exactly 10 digits
  const phoneRegex = /^\d{10}$/;
  if (!phoneRegex.test(phone.trim())) {
    return 'Phone number must be exactly 10 digits';
  }
  return '';
}

/**
 * Validates password confirmation.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string} Error message or empty string if valid.
 */
export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) {
    return 'Confirm Password is required';
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
}
