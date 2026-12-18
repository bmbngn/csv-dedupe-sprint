// main.mjs - CSV dedupe: header once, first occurrence wins.
// Whole-line rows: quoted commas need no parsing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

for (const file of readdirSync('/input').filter(f => f.endsWith('.in'))) {
  const text = readFileSync('/input/' + file, 'utf8');
  const end = text.endsWith('\n') ? text.length - 1 : text.length; // drop one trailing empty line
  const seen = new Set(), out = [];
  for (let start = 0; start <= end && text.length;) { // indexOf scan, no split() array
    let nl = text.indexOf('\n', start);
    if (nl < 0 || nl > end) nl = end;
    const row = text.slice(start, text.charCodeAt(nl - 1) === 13 ? nl - 1 : nl); // CRLF -> LF
    if (!seen.has(row)) { seen.add(row); out.push(row); } // header first: prints once, order kept
    if (nl === end) break;
    start = nl + 1;
  }
  writeFileSync('/output/' + file.slice(0, -3) + '.out', out.length ? out.join('\n') + '\n' : '');
}
