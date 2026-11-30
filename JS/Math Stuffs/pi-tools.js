export const getPiSegment = (digits, start, end) => digits.slice(start - 1, end);


export const analyzePiDigits = (segment) => {
  const counts = Array(10).fill(0);
  for (const digit of segment) counts[Number(digit)]++;
  const total = segment.length;
  const digitSum = [...segment].reduce((sum, digit) => sum + Number(digit), 0);
  const evenCount = [...segment].filter((digit) => Number(digit) % 2 === 0).length;
  const primeDigitCount = [...segment].filter((digit) => [2, 3, 5, 7].includes(Number(digit))).length;
  const highestCount = Math.max(...counts);
  const mostFrequent = counts.map((count, digit) => count === highestCount ? digit : null).filter((digit) => digit !== null);
  return { counts, total, digitSum, evenCount, oddCount: total - evenCount, primeDigitCount, mostFrequent };
};


export const findPiPattern = (digits, pattern) => {
  const positions = [];
  let searchFrom = 0;
  while (searchFrom < digits.length) {
    const index = digits.indexOf(pattern, searchFrom);
    if (index === -1) break;
    positions.push(index + 1);
    searchFrom = index + 1;
  }
  return positions;
};
