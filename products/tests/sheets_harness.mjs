// Zero-dependency test harness for the Etsy Google Sheets builders.
// 1) Runs the real .gs file against a mock of SpreadsheetApp and records every value, formula and named range.
// 2) Evaluates the recorded formulas with a small Google Sheets formula engine (only the functions the
//    builders use), so tests exercise the exact formulas that ship to buyers.
// Limitations: no number formats, no spill of array results into neighbor cells, single-column *IFS ranges.
// Final confirmation still needs a real Google Sheets run.
import fs from 'node:fs';
import vm from 'node:vm';

export const serial = (y, m, d) => (Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000;
export function parts(s) {
  const t = new Date(Date.UTC(1899, 11, 30) + Math.round(s) * 86400000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), weekday: t.getUTCDay() };
}
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export class SheetError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const colNum = (s) => [...s.toUpperCase()].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);

export function parseA1(a1) {
  const [a, b] = a1.replace(/\$/g, '').split(':');
  const p = (x) => {
    const m = x.match(/^([A-Za-z]+)?(\d+)?$/);
    if (!m) throw new Error('Bad A1 reference: ' + a1);
    return { c: m[1] ? colNum(m[1]) : null, r: m[2] ? Number(m[2]) : null };
  };
  const s = p(a);
  const e = b !== undefined ? p(b) : s;
  return { r1: s.r ?? 1, c1: s.c, r2: e.r ?? Infinity, c2: e.c ?? s.c };
}

class Ref {
  constructor(sheet, r1, c1, r2, c2) {
    Object.assign(this, { sheet, r1, c1, r2, c2 });
  }
  get single() {
    return this.r1 === this.r2 && this.c1 === this.c2;
  }
}

class Sheet {
  constructor(book, name) {
    Object.assign(this, { book, name, cells: new Map(), maxRows: 1000, charts: 0, usedRows: null });
  }
  get(r, c) {
    return this.cells.get(r * 1000 + c);
  }
  put(r, c, obj) {
    this.book.memo.clear();
    this.usedRows = null;
    if (obj) this.cells.set(r * 1000 + c, obj);
    else this.cells.delete(r * 1000 + c);
  }
  maxUsed() {
    if (this.usedRows === null) {
      let m = 0;
      for (const k of this.cells.keys()) m = Math.max(m, Math.floor(k / 1000));
      this.usedRows = m;
    }
    return this.usedRows;
  }
}

// ---------- formula parsing ----------
function tokenize(src) {
  const t = [];
  let i = 0;
  const refTail = () => {
    const m = src.slice(i).match(/^[A-Za-z0-9$]+(:[A-Za-z0-9$]+)?/);
    i += m[0].length;
    return m[0];
  };
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) { i++; continue; }
    if (ch === '"') {
      let s = '';
      i++;
      for (;;) {
        if (i >= src.length) throw new Error('Unterminated string in ' + src);
        if (src[i] === '"') {
          if (src[i + 1] === '"') { s += '"'; i += 2; continue; }
          i++;
          break;
        }
        s += src[i++];
      }
      t.push({ k: 'str', v: s });
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1]))) {
      const m = src.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
      t.push({ k: 'num', v: Number(m[0]) });
      i += m[0].length;
      continue;
    }
    if (ch === "'") {
      const j = src.indexOf("'", i + 1);
      const sheet = src.slice(i + 1, j);
      i = j + 1;
      if (src[i] !== '!') throw new Error('Expected ! after sheet name in ' + src);
      i++;
      t.push({ k: 'ref', sheet, a1: refTail() });
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      const word = src.slice(i).match(/^[A-Za-z0-9_$.]+/)[0];
      i += word.length;
      if (src[i] === '!') { i++; t.push({ k: 'ref', sheet: word, a1: refTail() }); continue; }
      if (src[i] === '(') { t.push({ k: 'func', v: word.toUpperCase() }); continue; }
      if (src[i] === ':') {
        const r = src.slice(i + 1).match(/^[A-Za-z0-9$]+/)[0];
        i += 1 + r.length;
        t.push({ k: 'ref', sheet: null, a1: word + ':' + r });
        continue;
      }
      if (/^\$?[A-Za-z]{1,3}\$?\d+$/.test(word)) { t.push({ k: 'ref', sheet: null, a1: word }); continue; }
      if (/^(TRUE|FALSE)$/i.test(word)) { t.push({ k: 'bool', v: word.toUpperCase() === 'TRUE' }); continue; }
      t.push({ k: 'name', v: word.toUpperCase() });
      continue;
    }
    const two = src.slice(i, i + 2);
    if (['<=', '>=', '<>'].includes(two)) { t.push({ k: 'op', v: two }); i += 2; continue; }
    if ('+-*/^&=<>'.includes(ch)) { t.push({ k: 'op', v: ch }); i++; continue; }
    if ('(),{};'.includes(ch)) { t.push({ k: ch }); i++; continue; }
    throw new Error(`Unexpected character "${ch}" in ${src}`);
  }
  return t;
}

export function parseFormula(formula) {
  const toks = tokenize(formula.replace(/^=/, ''));
  let p = 0;
  const peek = () => toks[p] || { k: 'eof' };
  const next = () => toks[p++];
  const expect = (k) => {
    const tk = next();
    if (!tk || tk.k !== k) throw new Error(`Expected "${k}" in ${formula}`);
    return tk;
  };
  const isOp = (...ops) => peek().k === 'op' && ops.includes(peek().v);
  const binLevel = (ops, sub) => () => {
    let l = sub();
    while (isOp(...ops)) {
      const op = next().v;
      l = { t: 'bin', op, l, r: sub() };
    }
    return l;
  };
  const prim = () => {
    const tk = next();
    if (!tk) throw new Error('Unexpected end of formula ' + formula);
    switch (tk.k) {
      case 'num': case 'str': case 'bool': return { t: 'lit', v: tk.v };
      case 'ref': return { t: 'ref', sheet: tk.sheet, a1: tk.a1 };
      case 'name': return { t: 'name', v: tk.v };
      case 'func': {
        expect('(');
        const args = [];
        if (peek().k !== ')') {
          args.push(expr());
          while (peek().k === ',') { next(); args.push(expr()); }
        }
        expect(')');
        return { t: 'fn', name: tk.v, args };
      }
      case '(': { const e = expr(); expect(')'); return e; }
      case '{': {
        const rows = [[]];
        for (;;) {
          rows[rows.length - 1].push(expr());
          const s = next();
          if (s.k === ',') continue;
          if (s.k === ';') { rows.push([]); continue; }
          if (s.k === '}') break;
          throw new Error('Bad array literal in ' + formula);
        }
        return { t: 'arr', rows };
      }
      default: throw new Error(`Unexpected token ${tk.k} in ${formula}`);
    }
  };
  const pow = binLevel(['^'], prim);
  const un = () => {
    if (isOp('-')) { next(); return { t: 'neg', e: un() }; }
    if (isOp('+')) { next(); return un(); }
    return pow();
  };
  const mul = binLevel(['*', '/'], un);
  const add = binLevel(['+', '-'], mul);
  const cat = binLevel(['&'], add);
  const expr = binLevel(['=', '<>', '<', '>', '<=', '>='], cat);
  const ast = expr();
  if (p !== toks.length) throw new Error('Trailing tokens in ' + formula);
  return ast;
}

// ---------- value semantics (Google Sheets) ----------
const chk = (x) => {
  if (x instanceof SheetError) throw x;
  return x;
};
function num(x) {
  chk(x);
  if (x === null) return 0;
  if (typeof x === 'boolean') return +x;
  if (typeof x === 'number') return x;
  if (x.trim() === '') return 0;
  if (/^-?\d+(\.\d+)?$/.test(x.trim())) return Number(x);
  throw new SheetError('#VALUE!');
}
function str(x) {
  chk(x);
  if (x === null) return '';
  if (typeof x === 'boolean') return x ? 'TRUE' : 'FALSE';
  if (typeof x === 'number') return Number.isInteger(x) ? String(x) : String(+x.toPrecision(15));
  return x;
}
function truthy(x) {
  chk(x);
  if (x === null) return false;
  if (typeof x === 'boolean') return x;
  if (typeof x === 'number') return x !== 0;
  if (/^true$/i.test(x)) return true;
  if (/^false$/i.test(x) || x === '') return false;
  throw new SheetError('#VALUE!');
}
const rank = (x) => (typeof x === 'number' ? 0 : typeof x === 'string' ? 1 : 2);
function compare(a, b) {
  chk(a);
  chk(b);
  if (a === null && b === null) return 0;
  if (a === null) a = typeof b === 'string' ? '' : typeof b === 'boolean' ? false : 0;
  if (b === null) b = typeof a === 'string' ? '' : typeof a === 'boolean' ? false : 0;
  if (rank(a) !== rank(b)) return rank(a) < rank(b) ? -1 : 1;
  if (typeof a === 'string') { a = a.toLowerCase(); b = b.toLowerCase(); }
  if (typeof a === 'boolean') { a = +a; b = +b; }
  return a < b ? -1 : a > b ? 1 : 0;
}
function round(x, n) {
  const f = 10 ** n;
  return (Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9)) / f;
}
const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function wildcard(p) {
  let s = '';
  for (let i = 0; i < p.length; i++) {
    const ch = p[i];
    if (ch === '~' && i + 1 < p.length) s += esc(p[++i]);
    else if (ch === '*') s += '[\\s\\S]*';
    else if (ch === '?') s += '[\\s\\S]';
    else s += esc(ch);
  }
  return new RegExp('^' + s + '$', 'i');
}
function makeCrit(c) {
  chk(c);
  if (typeof c === 'number') return (x) => typeof x === 'number' && x === c;
  if (typeof c === 'boolean') return (x) => x === c;
  const m = String(c ?? '').match(/^(<=|>=|<>|<|>|=)?([\s\S]*)$/);
  const op = m[1] || '=';
  const rest = m[2];
  const empty = (x) => x === null || x === '';
  if (rest !== '' && /^-?\d+(\.\d+)?$/.test(rest.trim())) {
    const n = Number(rest);
    return (x) => {
      if (typeof x !== 'number') return op === '<>';
      return { '=': x === n, '<>': x !== n, '<': x < n, '>': x > n, '<=': x <= n, '>=': x >= n }[op];
    };
  }
  if (op === '=') {
    if (rest === '') return empty;
    const re = wildcard(rest);
    return (x) => typeof x === 'string' && re.test(x);
  }
  if (op === '<>') {
    if (rest === '') return (x) => !empty(x);
    const re = wildcard(rest);
    return (x) => !(typeof x === 'string' && re.test(x));
  }
  return (x) => typeof x === 'string' && { '<': -1, '>': 1 }[op[0]] === compare(x, rest);
}
const flat = (a) => (Array.isArray(a) ? a.flat(Infinity) : [a]);
function broadcast(a, b, fn) {
  const A = Array.isArray(a) ? a : null;
  const B = Array.isArray(b) ? b : null;
  const shape = A || B;
  return shape.map((row, i) => row.map((_, j) => fn(A ? A[i][j] : a, B ? B[i][j] : b)));
}

// ---------- workbook ----------
export class Book {
  constructor() {
    Object.assign(this, {
      sheets: new Map(), order: [], names: {}, events: [], dateObjects: 0, today: serial(2026, 12, 23),
      memo: new Map(), parsed: new Map(), busy: new Set(), locale: null, timeZone: null,
    });
  }
  addSheet(name) {
    const sh = new Sheet(this, name);
    this.sheets.set(name, sh);
    this.order.push(sh);
    return sh;
  }
  rename(sh, name) {
    this.sheets.delete(sh.name);
    sh.name = name;
    this.sheets.set(name, sh);
  }
  sheet(name) {
    const s = this.sheets.get(name);
    if (!s) throw new Error('No sheet named ' + name);
    return s;
  }

  // --- public helpers for tests ---
  get(sheetName, a1) {
    const a = parseA1(a1);
    return this.cellValue(this.sheet(sheetName), a.r1, a.c1);
  }
  formula(sheetName, a1) {
    const a = parseA1(a1);
    const cell = this.sheet(sheetName).get(a.r1, a.c1);
    return cell && cell.f;
  }
  setRow(sheetName, r, c, values) {
    const sh = this.sheet(sheetName);
    values.forEach((v, j) => sh.put(r, c + j, toCell(v, this)));
  }
  set(sheetName, a1, v) {
    const a = parseA1(a1);
    this.sheet(sheetName).put(a.r1, a.c1, toCell(v, this));
  }
  clear(sheetName, a1) {
    const a = parseA1(a1);
    const sh = this.sheet(sheetName);
    for (let r = a.r1; r <= a.r2; r++) for (let c = a.c1; c <= a.c2; c++) sh.put(r, c, null);
  }
  named(name) {
    const n = this.names[name.toUpperCase()];
    if (!n) throw new Error('No named range ' + name);
    return this.cellValue(n.sheet, n.r, n.c);
  }
  setNamed(name, v) {
    const n = this.names[name.toUpperCase()];
    if (!n) throw new Error('No named range ' + name);
    n.sheet.put(n.r, n.c, toCell(v, this));
  }
  findRow(sheetName, col, pred) {
    const sh = this.sheet(sheetName);
    const c = typeof col === 'number' ? col : colNum(col);
    for (let r = 1; r <= sh.maxUsed(); r++) {
      const cell = sh.get(r, c);
      if (cell && pred(this.cellValue(sh, r, c))) return r;
    }
    return -1;
  }
  text(sheetName) {
    const sh = this.sheet(sheetName);
    const out = [];
    for (let r = 1; r <= sh.maxUsed(); r++) {
      const cell = sh.get(r, 1);
      if (cell && typeof cell.v === 'string') out.push(cell.v);
    }
    return out.join('\n');
  }
  evaluate(formula, sheetName) {
    const v = this.deref(this.evalNode(parseFormula(formula), this.sheet(sheetName)));
    return Array.isArray(v) && v.length === 1 && v[0].length === 1 ? v[0][0] : v;
  }

  // --- engine ---
  cellValue(sheet, r, c) {
    const key = sheet.name + '!' + r + ',' + c;
    if (this.memo.has(key)) return this.memo.get(key);
    const cell = sheet.get(r, c);
    let v;
    if (!cell) v = null;
    else if ('v' in cell) v = cell.v;
    else {
      if (this.busy.has(key)) throw new Error('Circular reference at ' + key);
      this.busy.add(key);
      try {
        if (!this.parsed.has(cell.f)) this.parsed.set(cell.f, parseFormula(cell.f));
        v = this.deref(this.evalNode(this.parsed.get(cell.f), sheet));
        if (Array.isArray(v) && v.length === 1 && v[0].length === 1) v = v[0][0];
      } catch (e) {
        if (!(e instanceof SheetError)) throw new Error(`${key} ${cell.f}: ${e.message}`);
        v = e;
      } finally {
        this.busy.delete(key);
      }
    }
    this.memo.set(key, v);
    return v;
  }
  deref(v) {
    if (v instanceof Ref) return v.single ? this.cellValue(v.sheet, v.r1, v.c1) : this.toArray(v);
    return v;
  }
  rows(ref) {
    return ref.r2 === Infinity ? Math.max(ref.sheet.maxUsed() - ref.r1 + 1, 0) : ref.r2 - ref.r1 + 1;
  }
  toArray(v, len) {
    if (v instanceof Ref) {
      const n = v.r2 === Infinity && len !== undefined ? len : this.rows(v);
      const out = [];
      for (let r = v.r1; r < v.r1 + n; r++) {
        const row = [];
        for (let c = v.c1; c <= v.c2; c++) row.push(this.cellValue(v.sheet, r, c));
        out.push(row);
      }
      return out;
    }
    return Array.isArray(v) ? v : [[v]];
  }
  scalar(v) {
    v = this.deref(v);
    if (Array.isArray(v)) {
      if (v.length === 1 && v[0].length === 1) return v[0][0];
      throw new SheetError('#VALUE!');
    }
    return v;
  }
  evalNode(n, sh) {
    switch (n.t) {
      case 'lit': return n.v;
      case 'ref': {
        const a = parseA1(n.a1);
        return new Ref(n.sheet ? this.sheet(n.sheet) : sh, a.r1, a.c1, a.r2, a.c2);
      }
      case 'name': {
        const nm = this.names[n.v];
        if (!nm) throw new SheetError('#NAME?');
        return new Ref(nm.sheet, nm.r, nm.c, nm.r, nm.c);
      }
      case 'neg': {
        const v = this.deref(this.evalNode(n.e, sh));
        return Array.isArray(v) ? v.map((row) => row.map((x) => -num(x))) : -num(v);
      }
      case 'bin': return this.binop(n.op, this.deref(this.evalNode(n.l, sh)), this.deref(this.evalNode(n.r, sh)));
      case 'fn': return this.call(n, sh);
      case 'arr': {
        const block = (row) => {
          const parts2 = row.map((e) => this.toArray(this.evalNode(e, sh)));
          return parts2[0].map((_, i) => parts2.flatMap((p) => p[i]));
        };
        return n.rows.flatMap(block);
      }
      default: throw new Error('Unknown node ' + n.t);
    }
  }
  binop(op, a, b) {
    if (Array.isArray(a) || Array.isArray(b)) return broadcast(a, b, (x, y) => this.binop(op, x, y));
    switch (op) {
      case '+': return num(a) + num(b);
      case '-': return num(a) - num(b);
      case '*': return num(a) * num(b);
      case '/': { const d = num(b); if (d === 0) throw new SheetError('#DIV/0!'); return num(a) / d; }
      case '^': return num(a) ** num(b);
      case '&': return str(a) + str(b);
      case '=': return compare(a, b) === 0;
      case '<>': return compare(a, b) !== 0;
      case '<': return compare(a, b) < 0;
      case '>': return compare(a, b) > 0;
      case '<=': return compare(a, b) <= 0;
      case '>=': return compare(a, b) >= 0;
      default: throw new Error('Unknown operator ' + op);
    }
  }
  ifs(rangeNodes, critNodes, sh) {
    const refs = rangeNodes.map((n) => this.evalNode(n, sh));
    const len = Math.max(...refs.map((r) => (r instanceof Ref ? this.rows(r) : this.toArray(r).length)));
    const cols = refs.map((r) => this.toArray(r, len).map((row) => row[0]));
    const crits = critNodes.map((n) => makeCrit(this.scalar(this.evalNode(n, sh))));
    const hits = [];
    for (let i = 0; i < len; i++) {
      if (crits.every((f, k) => !(cols[k][i] instanceof SheetError) && f(cols[k][i] ?? null))) hits.push(i);
    }
    return { cols, hits };
  }
  call(n, sh) {
    const A = n.args;
    const val = (i) => this.deref(this.evalNode(A[i], sh));
    const sc = (i) => this.scalar(this.evalNode(A[i], sh));
    const pairs = (start) => {
      const r = [];
      const c = [];
      for (let i = start; i < A.length; i += 2) { r.push(A[i]); c.push(A[i + 1]); }
      return [r, c];
    };
    const rangeNums = (args) => args.flatMap((_, i) => {
      const v = val(i);
      return Array.isArray(v) ? flat(v).filter((x) => chk(x) !== null && typeof x === 'number') : [num(v)];
    });
    switch (n.name) {
      case 'IF': {
        if (truthy(sc(0))) return A.length > 1 ? this.evalNode(A[1], sh) : true;
        return A.length > 2 ? this.evalNode(A[2], sh) : false;
      }
      case 'IFERROR': {
        try {
          const v = this.deref(this.evalNode(A[0], sh));
          if (v instanceof SheetError) return this.evalNode(A[1], sh);
          return v;
        } catch (e) {
          if (e instanceof SheetError) return this.evalNode(A[1], sh);
          throw e;
        }
      }
      case 'AND': case 'OR': {
        const vals = A.flatMap((_, i) => flat(val(i))).filter((x) => x !== null).map(truthy);
        return n.name === 'AND' ? vals.every(Boolean) : vals.some(Boolean);
      }
      case 'SUM': return rangeNums(A).reduce((s, x) => s + x, 0);
      case 'MIN': case 'MAX': {
        const xs = rangeNums(A);
        if (!xs.length) return 0;
        return n.name === 'MIN' ? Math.min(...xs) : Math.max(...xs);
      }
      case 'ROUND': return round(num(sc(0)), A.length > 1 ? num(sc(1)) : 0);
      case 'LEFT': {
        const k = A.length > 1 ? num(sc(1)) : 1;
        const v = val(0);
        return Array.isArray(v) ? v.map((row) => row.map((x) => str(x).slice(0, k))) : str(v).slice(0, k);
      }
      case 'TEXT': {
        const p = parts(num(sc(0)));
        const fmt = str(sc(1));
        if (fmt === 'mmm d, yyyy') return `${MON[p.m - 1]} ${p.d}, ${p.y}`;
        if (fmt === 'mmm') return MON[p.m - 1];
        throw new Error('Unsupported TEXT format ' + fmt);
      }
      case 'DATE': return serial(num(sc(0)), num(sc(1)), num(sc(2)));
      case 'YEAR': return parts(num(sc(0))).y;
      case 'MONTH': return parts(num(sc(0))).m;
      case 'EDATE': { const p = parts(num(sc(0))); return serial(p.y, p.m + num(sc(1)), p.d); }
      case 'TODAY': return this.today;
      case 'N': { const v = chk(sc(0)); return typeof v === 'number' ? v : typeof v === 'boolean' ? +v : 0; }
      case 'ISNUMBER': return typeof sc(0) === 'number';
      case 'COUNTA': return A.flatMap((_, i) => flat(val(i))).filter((x) => x !== null).length;
      case 'COUNTIF': case 'COUNTIFS': { const [r, c] = pairs(0); return this.ifs(r, c, sh).hits.length; }
      case 'SUMIFS': case 'MINIFS': {
        const [r, c] = pairs(1);
        const res = this.ifs(r, c, sh);
        const target = this.toArray(this.evalNode(A[0], sh), res.cols[0].length).map((row) => row[0]);
        const xs = res.hits.map((i) => chk(target[i] ?? null)).filter((x) => typeof x === 'number');
        if (n.name === 'SUMIFS') return xs.reduce((s, x) => s + x, 0);
        return xs.length ? Math.min(...xs) : 0;
      }
      case 'INDEX': {
        const arr = this.toArray(this.evalNode(A[0], sh));
        const r = num(sc(1));
        const c = A.length > 2 ? num(sc(2)) : 1;
        if (!arr[r - 1] || arr[r - 1][c - 1] === undefined) throw new SheetError('#REF!');
        return arr[r - 1][c - 1];
      }
      case 'MATCH': {
        if (A.length > 2 && num(sc(2)) !== 0) throw new Error('Only exact MATCH is supported');
        const needle = sc(0);
        const hay = flat(this.toArray(this.evalNode(A[1], sh)));
        const i = hay.findIndex((x) => !(x instanceof SheetError) && x !== null && rank(x) === rank(needle) &&
          compare(x, needle) === 0);
        if (i < 0) throw new SheetError('#N/A');
        return i + 1;
      }
      case 'FILTER': {
        const data = this.toArray(this.deref(this.evalNode(A[0], sh)));
        const cond = this.toArray(val(1));
        const out = data.filter((_, i) => truthy(cond[i][0]));
        if (!out.length) throw new SheetError('#N/A');
        return out;
      }
      default: throw new Error('Unsupported function ' + n.name);
    }
  }
}

function toCell(v, book) {
  if (v === '' || v === null || v === undefined) return null;
  if (Object.prototype.toString.call(v) === '[object Date]') {
    book.dateObjects++;
    return { v: serial(v.getFullYear(), v.getMonth() + 1, v.getDate()) };
  }
  if (typeof v === 'string' && v.startsWith('=')) return { f: v };
  if (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v)) return { v: Number(v) };
  return { v };
}

// ---------- Apps Script mock ----------
function chain() {
  const p = new Proxy(function () {}, {
    get: (_, k) => (k === 'build' ? () => ({}) : () => p),
    apply: () => p,
  });
  return p;
}

function makeServices(book) {
  const sheetProxies = new Map();
  const rangeOf = (sheet, r, c, nr, nc) => {
    const each = (fn) => { for (let i = 0; i < nr; i++) for (let j = 0; j < nc; j++) fn(r + i, c + j, i, j); };
    const impl = {
      sheet, r, c, nr, nc,
      setValue: (v) => { each((rr, cc) => sheet.put(rr, cc, toCell(v, book))); return proxy; },
      setValues: (arr) => {
        if (arr.length !== nr || arr[0].length !== nc) throw new Error(`setValues size mismatch on ${sheet.name}`);
        each((rr, cc, i, j) => sheet.put(rr, cc, toCell(arr[i][j], book)));
        return proxy;
      },
      setFormula: (f) => { book.events.push('formula'); each((rr, cc) => sheet.put(rr, cc, { f })); return proxy; },
      setFormulas: (arr) => {
        book.events.push('formula');
        if (arr.length !== nr || arr[0].length !== nc) throw new Error(`setFormulas size mismatch on ${sheet.name}`);
        each((rr, cc, i, j) => sheet.put(rr, cc, { f: arr[i][j] }));
        return proxy;
      },
      insertCheckboxes: () => { each((rr, cc) => sheet.put(rr, cc, { v: false })); return proxy; },
      protect: () => chain(),
      getValue: () => book.cellValue(sheet, r, c),
      getRow: () => r,
      getColumn: () => c,
    };
    const proxy = new Proxy(impl, { get: (t, k) => (k in t ? t[k] : () => proxy) });
    return proxy;
  };
  const sheetProxy = (sheet) => {
    if (sheetProxies.has(sheet)) return sheetProxies.get(sheet);
    const impl = {
      __sheet: sheet,
      setName: (name) => { book.rename(sheet, name); return proxy; },
      getName: () => sheet.name,
      getRange: (a, b, nr = 1, nc = 1) => {
        if (typeof a === 'string') {
          const p = parseA1(a);
          const rows = p.r2 === Infinity ? sheet.maxRows - p.r1 + 1 : p.r2 - p.r1 + 1;
          return rangeOf(sheet, p.r1, p.c1, rows, p.c2 - p.c1 + 1);
        }
        return rangeOf(sheet, a, b, nr, nc);
      },
      getMaxRows: () => sheet.maxRows,
      insertRowsAfter: (_, n) => { sheet.maxRows += n; return proxy; },
      newChart: () => chain(),
      insertChart: () => { sheet.charts++; },
      getCharts: () => [],
    };
    const proxy = new Proxy(impl, { get: (t, k) => (k in t ? t[k] : () => proxy) });
    sheetProxies.set(sheet, proxy);
    return proxy;
  };
  const ss = {
    setSpreadsheetLocale: (l) => { book.locale = l; book.events.push('locale'); },
    setSpreadsheetTimeZone: (tz) => { book.timeZone = tz; book.events.push('timezone'); },
    getSheets: () => book.order.map(sheetProxy),
    insertSheet: (name) => sheetProxy(book.addSheet(name)),
    setNamedRange: (name, range) => {
      if (range.nr !== 1 || range.nc !== 1) throw new Error('Harness supports single-cell named ranges only');
      book.names[name.toUpperCase()] = { sheet: range.sheet, r: range.r, c: range.c };
    },
    setActiveSheet: () => {},
    getUrl: () => 'mock://spreadsheet',
  };
  return {
    SpreadsheetApp: {
      create: (title) => { book.title = title; book.addSheet('Sheet1'); return ss; },
      flush: () => { book.events.push('flush'); },
      newDataValidation: () => chain(),
      BorderStyle: { SOLID: 'SOLID' },
      WrapStrategy: { OVERFLOW: 'OVERFLOW', WRAP: 'WRAP', CLIP: 'CLIP' },
      openById: () => { throw new Error('openById is not available in tests'); },
    },
    Charts: { ChartType: { BAR: 'BAR', COLUMN: 'COLUMN', LINE: 'LINE' } },
    Logger: { log: () => {} },
  };
}

export function loadProduct(gsPath, { today } = {}) {
  const book = new Book();
  if (today !== undefined) book.today = today;
  const ctx = vm.createContext({ ...makeServices(book), console });
  const src = fs.readFileSync(gsPath, 'utf8') + '\n;globalThis.__CFG = CFG;';
  vm.runInContext(src, ctx, { filename: String(gsPath) });
  ctx.buildTracker();
  return { book, CFG: ctx.__CFG };
}

export const near = (actual, expected, eps = 0.005) =>
  typeof actual === 'number' && Math.abs(actual - expected) <= eps;
