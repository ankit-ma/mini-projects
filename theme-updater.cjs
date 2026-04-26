const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(filePath));
    } else { 
      if (filePath.endsWith('.jsx')) results.push(filePath);
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/bg-white\/5/g, 'bg-bg');
  content = content.replace(/border-white\/10/g, 'border-bg');
  content = content.replace(/border-white\/5/g, 'border-bg');
  content = content.replace(/border-white\/20/g, 'border-bg');
  content = content.replace(/hover:bg-white\/10/g, 'hover:bg-bg-light');
  content = content.replace(/hover:bg-white\/5/g, 'hover:bg-bg');
  content = content.replace(/bg-surface-card\/60/g, 'bg-surface-card');
  content = content.replace(/bg-surface-card\/40/g, 'bg-surface-card');
  content = content.replace(/bg-bg\/60/g, 'bg-surface');
  content = content.replace(/bg-bg\/40/g, 'bg-surface');
  content = content.replace(/bg-bg\/30/g, 'bg-surface');
  content = content.replace(/bg-bg\/20/g, 'bg-surface');
  content = content.replace(/bg-surface-light\/60/g, 'bg-bg');
  content = content.replace(/bg-surface-light\/80/g, 'bg-bg');
  content = content.replace(/hover:bg-surface-light/g, 'hover:bg-bg-light');
  content = content.replace(/text-text-muted/g, 'text-text-muted'); // keep
  content = content.replace(/text-white/g, 'text-white'); // keep where needed (like buttons)
  fs.writeFileSync(file, content);
});
console.log('Theme classes updated successfully.');
