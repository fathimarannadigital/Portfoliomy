export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormInput): ValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (data.name.trim().length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.subject || data.subject.trim().length < 3) {
    errors.subject = "Please add a brief subject (at least 3 characters).";
  } else if (data.subject.trim().length > 150) {
    errors.subject = "Subject must be under 150 characters.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Please write a message (at least 10 characters).";
  } else if (data.message.trim().length > 3000) {
    errors.message = "Message must be under 3000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
