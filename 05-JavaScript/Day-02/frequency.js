function frequencies(text) {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
  return counts;
}
const result = frequencies('Java react JAVA');
console.log(Object.fromEntries(result));
if (result.get('java') !== 2 || result.get('react') !== 1) throw new Error('Wrong counts');
