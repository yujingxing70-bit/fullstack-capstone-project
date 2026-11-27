const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('gifts.json contains 16 documents', () => {
    const giftsPath = path.join(__dirname, '../util/import-mongo/gifts.json');
    const parsed = JSON.parse(fs.readFileSync(giftsPath, 'utf8'));
    assert.equal(parsed.docs.length, 16);
});
