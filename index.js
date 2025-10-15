const { marked } = require('marked');

function mdToHtml(md){
  return marked.parse(md || '');
}

if (require.main === module){
  const fs = require('fs');
  const md = fs.readFileSync('README.md', 'utf-8');
  console.log(mdToHtml(md));
}

module.exports = { mdToHtml };
