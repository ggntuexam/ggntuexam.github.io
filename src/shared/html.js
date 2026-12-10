/** Template tag for readable HTML templates; interpolated user text must use esc(). */
export function html(parts, ...values) {
  return parts.reduce(
    (result, part, index) => result + part + (index < values.length ? String(values[index]) : ''),
    '',
  );
}
