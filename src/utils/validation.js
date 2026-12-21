/**
 * Validates Report Lost and Report Found form fields.
 * Returns an object mapping field names to error messages.
 */
export function validateItemForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 3) {
    errors.name = 'Please enter an item name (at least 3 characters).';
  }

  if (!values.category || !values.category.trim()) {
    errors.category = 'Please select a category.';
  }

  if (!values.description || values.description.trim().length < 10) {
    errors.description = 'Please provide identifying details (at least 10 characters).';
  }

  if (!values.location || values.location.trim().length < 2) {
    errors.location = 'Please enter a campus location.';
  }

  if (!values.date || !/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Please select a valid date.';
  }

  const contact = (values.contact || '').trim();
  if (!contact) {
    errors.contact = 'Please provide contact info (email, phone, or campus desk).';
  } else if (contact.includes('@')) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contact)) {
      errors.contact = 'Please enter a valid email address.';
    }
  } else if (/^[\d\s\-+()]+$/.test(contact)) {
    const digitsOnly = contact.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      errors.contact = 'Please enter a valid phone number (at least 7 digits).';
    }
  } else if (contact.length < 5) {
    errors.contact = 'Please provide a complete email, phone number, or desk location.';
  }

  return errors;
}