const assert = require('assert');
const { mdToHtml } = require('./index');

const out = mdToHtml('# Title');
assert(out.includes('<h1>Title</h1>'));
console.log('ok');
