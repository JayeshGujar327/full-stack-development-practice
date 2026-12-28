function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
console.log(first(['Java', 'React']));
console.log(first<number>([]));
