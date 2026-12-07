/**
 * Comprehensive JavaScript form validation, sanitization, and input restriction utilities.
 * Enforces strict typing rules (e.g. blocking numeric digits in Name field, blocking letters in Phone field).
 */

export interface FormErrors {
  name?: string;
  email?: string;
  mobile?: string;
  service?: string;
  budget?: string;
  message?: string;
  [key: string]: string | undefined;
}

/**
 * JavaScript KeyDown handler for Name inputs:
 * Strictly blocks typing any number key (0-9) on physical and virtual keyboards.
 */
export function blockNumberKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
  // Allow navigation, deletion, copy/paste shortcuts
  if (
    e.key === 'Backspace' ||
    e.key === 'Delete' ||
    e.key === 'Tab' ||
    e.key === 'ArrowLeft' ||
    e.key === 'ArrowRight' ||
    e.key === 'Home' ||
    e.key === 'End' ||
    (e.ctrlKey && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) ||
    (e.metaKey && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase()))
  ) {
    return;
  }

  // Block numeric keys (top row and numpad)
  if (/[0-9]/.test(e.key) || (e.code && e.code.startsWith('Numpad') && /[0-9]/.test(e.key))) {
    e.preventDefault();
  }
}

/**
 * JavaScript Paste handler for Name inputs:
 * Automatically strips numbers if a user pastes text containing digits.
 */
export function sanitizeNamePaste(
  e: React.ClipboardEvent<HTMLInputElement>,
  setValue: (cleanValue: string) => void
): void {
  e.preventDefault();
  const pasted = e.clipboardData.getData('text');
  const clean = pasted.replace(/[0-9]/g, '');
  setValue(clean);
}

/**
 * JavaScript sanitization for Name: removes any digit 0-9
 */
export function sanitizeName(val: string): string {
  return val.replace(/[0-9]/g, '');
}

/**
 * JavaScript KeyDown handler for Phone/Mobile inputs:
 * Strictly blocks letters and invalid punctuation, permitting only digits, '+', spaces, and hyphens.
 */
export function blockNonPhoneKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
  if (
    e.key === 'Backspace' ||
    e.key === 'Delete' ||
    e.key === 'Tab' ||
    e.key === 'ArrowLeft' ||
    e.key === 'ArrowRight' ||
    e.key === 'Home' ||
    e.key === 'End' ||
    (e.ctrlKey && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) ||
    (e.metaKey && ['a', 'c', 'v', 'x'].includes(e.key.toLowerCase()))
  ) {
    return;
  }

  // Allow digits, '+', '-', '(', ')', and spaces
  if (!/[0-9+\-\s()]/.test(e.key)) {
    e.preventDefault();
  }
}

/**
 * JavaScript sanitization for Phone: keeps only digits, '+', '-', and spaces
 */
export function sanitizePhone(val: string): string {
  return val.replace(/[^0-9+\-\s()]/g, '');
}

/**
 * Validates a single field in real time via JavaScript.
 */
export function validateField(fieldName: string, value: string): string | null {
  const trimmed = (value || '').trim();

  switch (fieldName) {
    case 'name': {
      if (!trimmed) {
        return 'Full name is required.';
      }
      if (/[0-9]/.test(value)) {
        return 'Numbers are not allowed in name.';
      }
      if (trimmed.length < 2) {
        return 'Name must be at least 2 characters.';
      }
      if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        return 'Name contains invalid characters (letters only).';
      }
      return null;
    }

    case 'email': {
      if (!trimmed) {
        return 'Email address is required.';
      }
      // Strict standard RFC email regex
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(trimmed)) {
        return 'Please enter a valid email address (e.g. name@company.com).';
      }
      return null;
    }

    case 'mobile': {
      if (!trimmed) {
        return 'Mobile number is required.';
      }
      // Extract purely digits
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 10) {
        return 'Please enter a valid mobile number (minimum 10 digits).';
      }
      if (digitsOnly.length > 15) {
        return 'Mobile number cannot exceed 15 digits.';
      }
      return null;
    }

    case 'website':
    case 'websiteUrl': {
      if (!trimmed) return null; // Optional
      if (/\s/.test(trimmed)) {
        return 'Website URL cannot contain spaces.';
      }
      if (!trimmed.includes('.') || trimmed.length < 4) {
        return 'Please enter a valid website domain (e.g. yourbrand.com or https://yourbrand.com).';
      }
      return null;
    }

    case 'service': {
      if (!trimmed || trimmed === 'all') {
        return 'Please select a service area.';
      }
      return null;
    }

    case 'message': {
      if (!trimmed) {
        return 'Please share a brief summary of your project or goals.';
      }
      if (trimmed.length < 10) {
        return 'Please provide at least 10 characters so our team can prepare a useful scope.';
      }
      return null;
    }

    default:
      return null;
  }
}

/**
 * Validates all fields across the form.
 * Returns an object with `isValid` and mapped errors.
 */
export function validateLeadForm(data: {
  name: string;
  email: string;
  mobile: string;
  service?: string;
  message: string;
}): { isValid: boolean; errors: FormErrors } {
  const errors: FormErrors = {};

  const nameError = validateField('name', data.name);
  if (nameError) errors.name = nameError;

  const emailError = validateField('email', data.email);
  if (emailError) errors.email = emailError;

  const mobileError = validateField('mobile', data.mobile);
  if (mobileError) errors.mobile = mobileError;

  if (data.service !== undefined) {
    const serviceError = validateField('service', data.service);
    if (serviceError) errors.service = serviceError;
  }

  const messageError = validateField('message', data.message);
  if (messageError) errors.message = messageError;

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
