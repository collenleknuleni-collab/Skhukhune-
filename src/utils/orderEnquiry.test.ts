import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DELIVERY_OPTIONS,
  buildWhatsAppUrl,
  formatWhatsAppEnquiryMessage,
  validateOrderEnquiry,
} from './orderEnquiry';

test('DELIVERY_OPTIONS includes all six confirmed methods', () => {
  assert.deepEqual(DELIVERY_OPTIONS, [
    'The Courier Guy',
    'PEP',
    'Taxi transport',
    'Door-to-door delivery',
    'Collection at Block A',
    'Collection at an agreed collection point',
  ]);
});

test('validateOrderEnquiry rejects empty required fields', () => {
  const result = validateOrderEnquiry({
    fullName: '   ',
    phoneNumber: '',
    itemName: '',
    colour: '',
    size: '',
    deliveryLocation: '',
    deliveryMethod: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phoneNumber);
  assert.ok(result.errors.itemName);
  assert.ok(result.errors.deliveryLocation);
  assert.ok(result.errors.deliveryMethod);
  assert.equal(result.formattedMessage, '');
});

test('validateOrderEnquiry rejects invalid phone numbers and unsupported delivery options', () => {
  const result = validateOrderEnquiry({
    fullName: 'Nomsa Dlamini',
    phoneNumber: '1234',
    itemName: 'Blender',
    colour: 'Black',
    size: '',
    deliveryLocation: 'Polokwane',
    deliveryMethod: 'Drone',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.phoneNumber);
  assert.ok(result.errors.deliveryMethod);
  assert.equal(result.errors.fullName, undefined);
});

test('validateOrderEnquiry accepts valid enquiry and defaults optional colour/size', () => {
  const result = validateOrderEnquiry({
    fullName: 'Thabo Mokoena',
    phoneNumber: '072 123 4567',
    itemName: 'Kitchen Kettle',
    colour: '',
    size: '',
    deliveryLocation: 'Nelspruit, Mpumalanga',
    deliveryMethod: 'The Courier Guy',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.match(result.formattedMessage, /Thabo Mokoena/);
  assert.match(result.formattedMessage, /072 123 4567/);
  assert.match(result.formattedMessage, /Kitchen Kettle/);
  assert.match(result.formattedMessage, /Colour: Not specified/);
  assert.match(result.formattedMessage, /Size: Not specified/);
  assert.match(result.formattedMessage, /The Courier Guy/);
});

test('buildWhatsAppUrl encodes message cleanly and strips non-digits from phone', () => {
  const msg = formatWhatsAppEnquiryMessage({
    fullName: 'Lerato Khumalo',
    phoneNumber: '+27 82 555 0199',
    itemName: 'Storage Container Set',
    colour: 'Cream',
    size: '12-piece',
    deliveryLocation: 'Durban',
    deliveryMethod: 'PEP',
  });
  const url = buildWhatsAppUrl('+27 82 000 0000', msg);

  assert.ok(url.startsWith('https://wa.me/27820000000?text='));
  assert.ok(url.includes(encodeURIComponent('Lerato Khumalo')));
  assert.ok(url.includes(encodeURIComponent('PEP')));
});
