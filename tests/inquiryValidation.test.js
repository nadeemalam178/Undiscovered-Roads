import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmailAddress, validateInquiry } from '../src/lib/inquiryValidation.js';
import { calculateTripEstimate } from '../src/lib/tripPricing.js';
import inquiryHandler from '../api/inquiries.js';

const validInquiry = {
  fullName: 'A Traveller',
  contactVal: 'traveller@example.com',
  routeSelect: 'Nalanda and Rajgir',
  travelMonth: 'Jan – Mar 2027',
  groupSize: 2,
  travelStyle: 'Family / Couple Outbound Holiday',
  tripNotes: 'Needs an easy-paced itinerary.',
  consent: true,
};

function createResponse() {
  return {
    headers: {},
    statusCode: 0,
    body: null,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test('valid inquiry is normalized and accepted', () => {
  const result = validateInquiry({ ...validInquiry, fullName: '  A Traveller  ' });
  assert.equal(result.value.name, 'A Traveller');
  assert.equal(result.value.groupSize, 2);
});

test('rejects invalid contact details and group sizes', () => {
  assert.match(validateInquiry({ ...validInquiry, contactVal: 'bad' }).error, /valid email/);
  assert.match(validateInquiry({ ...validInquiry, groupSize: 51 }).error, /between 1 and 50/);
  assert.match(validateInquiry({ ...validInquiry, groupSize: true }).error, /between 1 and 50/);
  assert.match(validateInquiry({ ...validInquiry, consent: false }).error, /Consent is required/);
});

test('bounds free-text fields and recognizes the spam honeypot', () => {
  const result = validateInquiry({ ...validInquiry, tripNotes: 'x'.repeat(2500) });
  assert.equal(result.value.tripNotes.length, 2000);
  assert.equal(validateInquiry({ ...validInquiry, companyWebsite: 'spam' }).honeypot, true);
});

test('identifies email contacts for reply and confirmation handling', () => {
  assert.equal(isEmailAddress('traveller@example.com'), true);
  assert.equal(isEmailAddress('+91 98765 43210'), false);
});

test('trip estimate breakdown sums to the displayed total', () => {
  const estimate = calculateTripEstimate({
    direction: 'inbound',
    days: 5,
    travelers: 2,
    addonCosts: [1200],
  });
  assert.deepEqual(estimate, {
    baseTotal: 34000,
    addonsTotal: 2400,
    perPerson: 18200,
    total: 36400,
  });
  assert.equal(
    calculateTripEstimate({
      direction: 'outbound',
      days: 2,
      travelers: 1,
      addonCosts: [],
    }).total,
    10400
  );
  assert.throws(
    () => calculateTripEstimate({ direction: 'unknown', days: 2, travelers: 1, addonCosts: [] }),
    /direction must be inbound or outbound/
  );
});

test('inquiry endpoint only accepts POST requests', async () => {
  const res = createResponse();
  await inquiryHandler({ method: 'GET', headers: {} }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'POST');
});

test('inquiry endpoint rejects submissions without explicit consent', async () => {
  const res = createResponse();
  await inquiryHandler({
    method: 'POST',
    headers: {},
    body: { ...validInquiry, consent: false },
  }, res);
  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /Consent is required/);
});

test('inquiry endpoint discards honeypot submissions without recording them', async () => {
  const res = createResponse();
  await inquiryHandler({
    method: 'POST',
    headers: {},
    body: { ...validInquiry, companyWebsite: 'filled by bot' },
  }, res);
  assert.equal(res.statusCode, 202);
  assert.deepEqual(res.body, { ok: true });
});
