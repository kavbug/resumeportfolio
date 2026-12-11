import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from '../data/resumeData.js';

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const FIELD_LIMITS = {
  name: 100,
  email: 160,
  subject: 150,
  messageMin: 10,
  messageMax: 3000,
};

/**
 * Strips control characters, HTML tags, and excessive whitespace from user input.
 */
export function sanitizeInput(value, { preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return '';

  // Remove ASCII control chars except \n (10) and \t (9) when preserving multiline formatting.
  let cleaned = Array.from(value)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 9 || code === 10 || (code >= 32 && code !== 127);
    })
    .join('');

  // Strip angle-bracket tags to prevent HTML injection in downstream email templates.
  cleaned = cleaned.replace(/<[^>]*>/g, '').replace(/[<>]/g, '');

  if (preserveNewlines) {
    return cleaned
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  return cleaned.replace(/\s+/g, ' ').trim();
}

/**
 * Validates required contact form fields, email syntax, and message bounds.
 */
export function validateContactForm(rawData) {
  const sanitized = {
    name: sanitizeInput(rawData.name),
    email: sanitizeInput(rawData.email).toLowerCase(),
    subject: sanitizeInput(rawData.subject),
    message: sanitizeInput(rawData.message, { preserveNewlines: true }),
  };

  const errors = {};

  if (!sanitized.name) {
    errors.name = 'Full name is required.';
  } else if (sanitized.name.length < 2) {
    errors.name = 'Please enter at least 2 characters for your full name.';
  } else if (sanitized.name.length > FIELD_LIMITS.name) {
    errors.name = `Full name must be ${FIELD_LIMITS.name} characters or fewer.`;
  }

  if (!sanitized.email) {
    errors.email = 'Email address is required.';
  } else if (
    sanitized.email.length > FIELD_LIMITS.email ||
    !EMAIL_REGEX.test(sanitized.email)
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.subject) {
    errors.subject = 'Subject is required.';
  } else if (sanitized.subject.length > FIELD_LIMITS.subject) {
    errors.subject = `Subject must be ${FIELD_LIMITS.subject} characters or fewer.`;
  }

  if (!sanitized.message) {
    errors.message = 'Message is required.';
  } else if (sanitized.message.length < FIELD_LIMITS.messageMin) {
    errors.message = `Please enter a message of at least ${FIELD_LIMITS.messageMin} characters.`;
  } else if (sanitized.message.length > FIELD_LIMITS.messageMax) {
    errors.message = `Message must be ${FIELD_LIMITS.messageMax} characters or fewer.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

/**
 * Reads and verifies EmailJS environment configuration without embedding secrets.
 */
export function getEmailJSConfig(envOverride) {
  const hasViteEnv = typeof import.meta !== 'undefined' && typeof import.meta.env !== 'undefined';

  const rawServiceId = envOverride
    ? envOverride.VITE_EMAILJS_SERVICE_ID
    : hasViteEnv
      ? import.meta.env.VITE_EMAILJS_SERVICE_ID
      : '';
  const rawTemplateId = envOverride
    ? envOverride.VITE_EMAILJS_TEMPLATE_ID
    : hasViteEnv
      ? import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      : '';
  const rawPublicKey = envOverride
    ? envOverride.VITE_EMAILJS_PUBLIC_KEY
    : hasViteEnv
      ? import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      : '';

  const serviceId = (rawServiceId || '').trim();
  const templateId = (rawTemplateId || '').trim();
  const publicKey = (rawPublicKey || '').trim();

  const isPlaceholder = (val) => !val || val.startsWith('your_emailjs_');

  if (isPlaceholder(serviceId) || isPlaceholder(templateId) || isPlaceholder(publicKey)) {
    return null;
  }

  return { serviceId, templateId, publicKey };
}

/**
 * Builds a structured template payload and sends the email via EmailJS.
 */
export async function sendPortfolioEmail(sanitizedData, { env, sendFn } = {}) {
  const config = getEmailJSConfig(env);
  if (!config) {
    throw new Error(
      'Email service is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your environment.',
    );
  }

  const now = new Date();
  const submittedAt = `${now.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })} (${now.toISOString()})`;

  const templateParams = {
    to_email: PERSONAL_INFO.email,
    to_name: PERSONAL_INFO.name,
    from_name: sanitizedData.name,
    visitor_name: sanitizedData.name,
    from_email: sanitizedData.email,
    visitor_email: sanitizedData.email,
    reply_to: sanitizedData.email,
    subject: `New Portfolio Contact – ${sanitizedData.name}`,
    visitor_subject: sanitizedData.subject,
    message: sanitizedData.message,
    submitted_at: submittedAt,
  };

  const deliver = sendFn || emailjs.send;
  const response = await deliver(
    config.serviceId,
    config.templateId,
    templateParams,
    { publicKey: config.publicKey },
  );

  if (!response || response.status !== 200) {
    throw new Error('Email delivery service did not confirm receipt. Please try again later.');
  }

  return response;
}
