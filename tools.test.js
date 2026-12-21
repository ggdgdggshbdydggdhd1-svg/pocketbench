const test = require('node:test');
const assert = require('node:assert/strict');
const {estimate, splitText, cleanLink} = require('./tools');
test('example costs $30 per month', () => assert.equal(estimate(100,2000,500,2.5,10)*30,30));
test('zero requests', () => assert.equal(estimate(0,2,5,2,3),0));
test('bad usage', () => {
  for (const n of [NaN,-1,1.2,Infinity]) assert.throws(() => estimate(n,1,2,3,4));
});
test('preserve Chinese, spaces, newlines and emoji', () => {
  const text = '开源🌿。 a\n你好 👋！';
  for (let n=1;n<=20;n++) {
    const chunks = splitText(text,n);
    assert.equal(chunks.join(''),text);
    assert.ok(chunks.every(x => Array.from(x).length <= n));
  }
  assert.deepEqual(splitText('🙂😊',1),['🙂','😊']);
});
test('sentence boundary', () => assert.deepEqual(splitText('你好。世界！',4),['你好。','世界！']));
test('empty and invalid input', () => {
  assert.deepEqual(splitText('',1),[]);
  assert.throws(() => splitText('x',0));
});
test('preserve query bytes, duplicates and fragment', () =>
  assert.equal(cleanLink('https://a.com/?x=1&UtM_id=s&x=a%20b#top'), 'https://a.com/?x=1&x=a%20b#top'));
test('remove empty query', () => assert.equal(cleanLink('https://a.com?fbclid=x#z'),'https://a.com#z'));
test('leave other input intact', () => {
  for (const x of ['https://x.com/#?utm_x=1','not a link','mailto:a?gclid=x','https://x.com/?ref=s']) assert.equal(cleanLink(x),x);
});
