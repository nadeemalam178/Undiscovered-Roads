const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanText(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, maxLength);
}

export function validateInquiry(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Invalid inquiry data.' };
  }

  if (cleanText(input.companyWebsite, 200)) {
    return { honeypot: true };
  }
  if (input.consent !== true) {
    return { error: 'Consent is required to record this inquiry.' };
  }

  const name = cleanText(input.fullName, 100);
  const contact = cleanText(input.contactVal, 254);
  const route = cleanText(input.routeSelect, 180);
  const travelWindow = cleanText(input.travelMonth, 80);
  const travelStyle = cleanText(input.travelStyle, 100);
  const tripNotes = cleanText(input.tripNotes, 2000);
  const groupSize =
    typeof input.groupSize === 'number'
      ? input.groupSize
      : typeof input.groupSize === 'string' && input.groupSize.trim()
        ? Number(input.groupSize)
        : Number.NaN;
  const phoneDigits = contact.replace(/\D/g, '');

  if (!name || !contact || !route || !travelWindow || !travelStyle) {
    return { error: 'Complete all required inquiry fields.' };
  }
  if (!EMAIL_PATTERN.test(contact) && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
    return { error: 'Enter a valid email address or phone number.' };
  }
  if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 50) {
    return { error: 'Travelers must be between 1 and 50.' };
  }

  return {
    value: { name, contact, route, travelWindow, groupSize, travelStyle, tripNotes },
  };
}

export function isEmailAddress(value) {
  return EMAIL_PATTERN.test(value);
}
