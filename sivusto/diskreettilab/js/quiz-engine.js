export function parseNumber(value) {
  if (typeof value === 'number') return value;
  const cleaned = String(value ?? '')
    .trim()
    .replace(/\s/g, '')
    .replace(',', '.');
  return cleaned === '' ? Number.NaN : Number(cleaned);
}

export function normalizeText(value) {
  return String(value ?? '')
    .trim()
    .toLocaleLowerCase('fi')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/[.!?]$/g, '');
}

export function normalizeSet(value) {
  if (Array.isArray(value)) return [...new Set(value.map(normalizeText).filter(Boolean))].sort();
  const raw = normalizeText(value)
    .replace(/^\{/, '')
    .replace(/\}$/, '')
    .trim();
  if (!raw || raw === '∅' || raw === 'tyhjä joukko') return [];
  return [...new Set(raw.split(/[,;\s]+/).map(normalizeText).filter(Boolean))].sort();
}

export function checkAnswer(task, value) {
  if (!task) return false;

  if (task.type === 'numeric') {
    const actual = parseNumber(value);
    const expectedValues = (Array.isArray(task.correct) ? task.correct : [task.correct]).map(parseNumber);
    const tolerance = task.tolerance ?? 1e-6;
    return Number.isFinite(actual) && expectedValues.some(expected => Math.abs(actual - expected) <= tolerance);
  }

  if (task.type === 'set') {
    const actual = normalizeSet(value);
    const expected = normalizeSet(task.correct);
    return actual.length === expected.length && actual.every((item, index) => item === expected[index]);
  }

  if (task.type === 'multi') {
    const actual = [...(value || [])].map(String).sort();
    const expected = [...task.correct].map(String).sort();
    return actual.length === expected.length && actual.every((item, index) => item === expected[index]);
  }

  const actual = normalizeText(value);
  const expectedValues = (Array.isArray(task.correct) ? task.correct : [task.correct]).map(normalizeText);
  const compact = item => item.replace(/[\s_]/g, '');
  return expectedValues.includes(actual) || expectedValues.map(compact).includes(compact(actual));
}

export function solveLinear(a, b, c) {
  const values = [a, b, c].map(Number);
  if (values.some(value => !Number.isFinite(value))) return { kind: 'invalid' };
  [a, b, c] = values;
  if (a === 0 && b === c) return { kind: 'infinite' };
  if (a === 0) return { kind: 'none' };
  return { kind: 'one', x: (c - b) / a };
}

export function solveQuadratic(a, b, c) {
  [a, b, c] = [a, b, c].map(Number);
  if (![a, b, c].every(Number.isFinite) || a === 0) return { kind: 'invalid' };
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return { kind: 'none-real', discriminant };
  if (discriminant === 0) return { kind: 'one', discriminant, roots: [-b / (2 * a)] };
  const root = Math.sqrt(discriminant);
  return {
    kind: 'two',
    discriminant,
    roots: [(-b - root) / (2 * a), (-b + root) / (2 * a)]
  };
}

export function convertBase(value, fromBase, toBase, maxFractionDigits = 16) {
  const from = Number(fromBase);
  const to = Number(toBase);
  const input = String(value).trim().toUpperCase().replace(/[\s_]/g, '').replace(',', '.');
  if (![from, to].every(base => Number.isInteger(base) && base >= 2 && base <= 36)) return null;
  if (!/^-?[0-9A-Z]+(?:\.[0-9A-Z]+)?$/.test(input)) return null;

  const negative = input.startsWith('-');
  const unsigned = negative ? input.slice(1) : input;
  const [integerDigits, fractionDigits = ''] = unsigned.split('.');
  const digitsAreValid = [...integerDigits, ...fractionDigits]
    .every(character => Number.parseInt(character, 36) < from);
  if (!digitsAreValid) return null;

  let integerValue = 0;
  for (const character of integerDigits) {
    integerValue = integerValue * from + Number.parseInt(character, 36);
    if (!Number.isSafeInteger(integerValue)) return null;
  }

  let fractionValue = 0;
  for (let index = 0; index < fractionDigits.length; index += 1) {
    fractionValue += Number.parseInt(fractionDigits[index], 36) / from ** (index + 1);
  }

  const absoluteDecimal = integerValue + fractionValue;
  if (to === 10) {
    const decimal = Number.parseFloat((absoluteDecimal * (negative ? -1 : 1)).toPrecision(14));
    return String(decimal).toUpperCase();
  }

  let convertedInteger = Math.floor(absoluteDecimal).toString(to).toUpperCase();
  let remaining = absoluteDecimal - Math.floor(absoluteDecimal);
  let convertedFraction = '';
  const epsilon = 1e-12;
  for (let index = 0; index < maxFractionDigits && remaining > epsilon; index += 1) {
    const scaled = remaining * to;
    const digit = Math.min(to - 1, Math.floor(scaled + epsilon));
    convertedFraction += digit.toString(to).toUpperCase();
    remaining = scaled - digit;
    if (remaining < epsilon || 1 - remaining < epsilon) remaining = 0;
  }

  if (!convertedInteger) convertedInteger = '0';
  const sign = negative && absoluteDecimal !== 0 ? '-' : '';
  const suffix = remaining > epsilon ? '…' : '';
  return `${sign}${convertedInteger}${convertedFraction ? `.${convertedFraction}` : ''}${suffix}`;
}

export function toUnsignedBits(value, bits = 8) {
  const number = Number(value);
  const max = 2 ** bits - 1;
  if (!Number.isInteger(number) || !Number.isInteger(bits) || bits < 2 || number < 0 || number > max) return null;
  return number.toString(2).padStart(bits, '0');
}

export function toSignMagnitude(value, bits = 8) {
  const number = Number(value);
  const maxMagnitude = 2 ** (bits - 1) - 1;
  if (!Number.isInteger(number) || !Number.isInteger(bits) || bits < 2 || Math.abs(number) > maxMagnitude) return null;
  return `${number < 0 ? '1' : '0'}${Math.abs(number).toString(2).padStart(bits - 1, '0')}`;
}

export function toOnesComplement(value, bits = 8) {
  const number = Number(value);
  const positive = toSignMagnitude(Math.abs(number), bits);
  if (!Number.isInteger(number) || positive === null) return null;
  return number < 0 ? [...positive].map(bit => bit === '0' ? '1' : '0').join('') : positive;
}

export function toTwosComplement(value, bits = 8) {
  const number = Number(value);
  const min = -(2 ** (bits - 1));
  const max = 2 ** (bits - 1) - 1;
  if (!Number.isInteger(number) || !Number.isInteger(bits) || bits < 2 || number < min || number > max) return null;
  const encoded = number < 0 ? 2 ** bits + number : number;
  return encoded.toString(2).padStart(bits, '0');
}

export function decodeTwosComplement(value) {
  const bits = String(value).replace(/[\s_]/g, '');
  if (!/^[01]{2,}$/.test(bits)) return null;
  const unsigned = Number.parseInt(bits, 2);
  return bits[0] === '1' ? unsigned - 2 ** bits.length : unsigned;
}

export function toFloat32Bits(value) {
  const number = Number(value);
  if (Number.isNaN(number) && normalizeText(value) !== 'nan') return null;
  const buffer = new ArrayBuffer(4);
  const view = new DataView(buffer);
  view.setFloat32(0, number, false);
  const bits = view.getUint32(0, false).toString(2).padStart(32, '0');
  return {
    bits,
    sign: bits.slice(0, 1),
    exponent: bits.slice(1, 9),
    mantissa: bits.slice(9),
    storedValue: view.getFloat32(0, false)
  };
}

export function setOperation(aValues, bValues, operation) {
  const a = new Set(aValues);
  const b = new Set(bValues);
  if (operation === 'union') return [...new Set([...a, ...b])].sort(compareValues);
  if (operation === 'intersection') return [...a].filter(value => b.has(value)).sort(compareValues);
  if (operation === 'differenceAB') return [...a].filter(value => !b.has(value)).sort(compareValues);
  if (operation === 'differenceBA') return [...b].filter(value => !a.has(value)).sort(compareValues);
  return [];
}

function compareValues(a, b) {
  return String(a).localeCompare(String(b), 'fi', { numeric: true });
}

export function truthValue(p, q, operator) {
  if (operator === 'and') return p && q;
  if (operator === 'or') return p || q;
  if (operator === 'xor') return Boolean(p) !== Boolean(q);
  if (operator === 'implication') return !p || q;
  if (operator === 'equivalence') return p === q;
  return false;
}

export function calculateStats(values) {
  const numbers = values.map(Number).filter(Number.isFinite).sort((a, b) => a - b);
  if (!numbers.length) return null;
  const sum = numbers.reduce((total, value) => total + value, 0);
  const middle = Math.floor(numbers.length / 2);
  const median = numbers.length % 2 ? numbers[middle] : (numbers[middle - 1] + numbers[middle]) / 2;
  const frequencies = new Map();
  numbers.forEach(value => frequencies.set(value, (frequencies.get(value) || 0) + 1));
  const highest = Math.max(...frequencies.values());
  const modes = highest === 1 ? [] : [...frequencies].filter(([, count]) => count === highest).map(([value]) => value);
  return { count: numbers.length, mean: sum / numbers.length, median, modes, min: numbers[0], max: numbers.at(-1), frequencies };
}

export function formatNumber(value, digits = 4) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('fi-FI', { maximumFractionDigits: digits }).format(value);
}
