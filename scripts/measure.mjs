import fs from 'node:fs';
import path from 'node:path';

function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p) : [p];
  });
}
const baseline = files('baseline/lab6').filter(p => p.endsWith('.ts.txt'));
const after = files('tests').filter(p => p.endsWith('.ts') && !p.includes(path.sep + 'lab7' + path.sep));
const patterns = [
  ['Username (placeholder)', /getByPlaceholder\('Username'\)/g],
  ['Inventory cards (CSS)', /locator\('\.inventory_item'\)/g],
  ['Inventory items (test id)', /getByTestId\('inventory-item'\)/g],
  ['Equivalent item selectors', /locator\('\.inventory_item'\)|getByTestId\('inventory-item'\)/g],
  ['Cart item selector (CSS)', /locator\('\.cart_item'\)/g],
];
function count(list, re) {
  return list.reduce((sum, p) => sum + (fs.readFileSync(p, 'utf8').match(re) || []).length, 0);
}
function spec(list) { return list.filter(p => /\.spec\.ts(\.txt)?$/.test(p)); }
console.table(patterns.map(([selector, re]) => ({
  selector,
  'before spec': count(spec(baseline), re),
  'before all': count(baseline, re),
  'after spec': count(spec(after), re),
  'after all': count(after, re),
})));
const actualSpecs = files('tests').filter(p => p.endsWith('.spec.ts'));
const raw = /\.(?:locator|frameLocator|getByRole|getByText|getByTestId|getByPlaceholder|getByLabel|getByAltText|getByTitle)\s*\(/g;
const objects = files('tests').filter(p => /(?:\.page|\.component)\.ts$/.test(p));
console.log('Raw locator calls in active specs:', count(actualSpecs, raw));
console.log('expect() calls in page/component objects:', count(objects, /\bexpect\s*\(/g));
