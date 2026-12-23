import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, summarise, toText, type Values } from '../src/lib/enquiry.ts';

const today = '2027-01-10';
const good: Values = {
  name: 'Test Person', email: 'test@example.com', phone: '077 000 0000', type: 'weddings', date: '2027-06-01', location: 'Galle',
  guests: '51 to 150', budget: 'Not sure yet', services: ['Event production'], description: 'A garden wedding with a small stage.', contactMethod: 'Email',
};

test('a complete enquiry passes', () => assert.deepEqual(validate(good, today), {}));
test('an empty enquiry reports every required field', () => {
  assert.deepEqual(Object.keys(validate({}, today)).sort(),
    ['budget', 'contactMethod', 'date', 'description', 'email', 'guests', 'location', 'name', 'phone', 'services', 'type']);
});
test('today is accepted and yesterday is not', () => {
  assert.equal(validate({ ...good, date: today }, today).date, undefined);
  assert.ok(validate({ ...good, date: '2027-01-09' }, today).date);
});
test('the alternative date must differ from the preferred date', () => {
  assert.ok(validate({ ...good, altDate: good.date }, today).altDate);
  assert.equal(validate({ ...good, altDate: '2027-06-08' }, today).altDate, undefined);
});
test('corporate events need an organisation', () => {
  assert.ok(validate({ ...good, type: 'corporate' }, today).organisation);
  assert.equal(validate({ ...good, type: 'corporate', organisation: 'Example Ltd' }, today).organisation, undefined);
});
test('bad phone numbers and emails are caught', () => {
  assert.ok(validate({ ...good, phone: '12345' }, today).phone);
  assert.ok(validate({ ...good, phone: 'call me maybe 0770000000' }, today).phone);
  assert.ok(validate({ ...good, email: 'name@host' }, today).email);
  assert.equal(validate({ ...good, phone: '+94 77 000 0000' }, today).phone, undefined);
});
test('conditional fields are checked only for their own event type', () => {
  assert.ok(validate({ ...good, type: 'conferences', sessions: '-2' }, today).sessions);
  assert.equal(validate({ ...good, sessions: '-2' }, today).sessions, undefined);
  assert.ok(validate({ ...good, ceremony: '2020-01-01' }, today).ceremony);
});
test('the summary leaves out empty and irrelevant answers', () => {
  const rows = summarise({ ...good, ceremony: '2027-06-01', sessions: '4' }, 'Weddings');
  const labels = rows.map(([k]) => k);
  assert.ok(labels.includes('Ceremony date'));
  assert.ok(!labels.includes('Number of sessions'));
  assert.ok(!labels.includes('Organisation'));
  assert.match(toText(rows), /Event type: Weddings/);
});

test('dates in the summary are written out', () => {
  const rows = Object.fromEntries(summarise(good, 'Weddings'));
  assert.equal(rows['Preferred date'], '1 June 2027');
  assert.equal(rows.Phone, '077 000 0000');
});
