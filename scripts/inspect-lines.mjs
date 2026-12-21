import fs from 'node:fs';
import { GET_STORIES } from '../src/data/getLevelData.js';
const man = JSON.parse(fs.readFileSync('docs/audio/manifest.json','utf8'));
const norm = function(s){ return s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim(); };
for (const s of GET_STORIES) {
  const exp = man.lines.filter(function(l){return l.storyId===s.id;});
  let bad = 0;
  s.lines.forEach(function(l, i){
    const a = norm(l.plain), b = norm((exp[i]||{}).text || '');
    if (a !== b) { bad++; console.log(s.id + ' L' + (i+1) + ' DIFIERE'); console.log('  web:     ' + a); console.log('  guion:   ' + b); }
  });
  console.log(s.id + ' titulo="' + s.title + '" diferencias=' + bad + '/' + s.lines.length);
}
