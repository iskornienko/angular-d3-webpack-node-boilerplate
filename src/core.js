export function analyze(values) {
  if (
    !Array.isArray(values) ||
    values.length < 2 ||
    values.length > 500 ||
    !values.every((v) => Number.isFinite(v) && Math.abs(v) <= 1e9)
  )
    throw Error("Use 2–500 numbers between −1e9 and 1e9");
  const low = Math.min(...values),
    high = Math.max(...values);
  return {
    values,
    low,
    high,
    points: values.map((v, i) => [
      15 + (i * 970) / (values.length - 1),
      high === low ? 120 : 220 - ((v - low) * 200) / (high - low),
    ]),
  };
}
