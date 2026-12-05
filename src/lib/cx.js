/**
 * Join class names. Strings are kept when truthy; for objects, keys whose
 * value is truthy are kept. `cx('a', false, { b: true, c: 0 })` → `'a b'`.
 */
export function cx(...args) {
  const out = [];
  for (const arg of args) {
    if (!arg) continue;
    if (typeof arg === 'string') {
      out.push(arg);
    } else if (typeof arg === 'object') {
      for (const key in arg) {
        if (arg[key]) out.push(key);
      }
    }
  }
  return out.join(' ');
}
