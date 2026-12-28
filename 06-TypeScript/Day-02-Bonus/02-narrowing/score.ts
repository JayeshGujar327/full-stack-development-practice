function formatScore(score: number | string): string {
  return typeof score === 'number' ? 'Score: ' + score.toFixed(1) : score.trim();
}
console.log(formatScore(8.5));
console.log(formatScore(' Pending '));
