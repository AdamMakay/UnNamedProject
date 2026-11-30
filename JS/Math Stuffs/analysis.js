// Analysises
export const getStatistics = (numbers) => {
  const sum = numbers.reduce((total, number) => total + number, 0);
  const average = sum / numbers.length;
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
  const smallest = sorted[0];
  const largest = sorted[sorted.length - 1];
  return { sum, average, median, smallest, largest, range: largest - smallest };
};

export const analyzeSequence = (numbers) => {
  const differences = numbers.slice(1).map((number, index) => number - numbers[index]);
  const secondDifferences = differences.slice(1).map((number, index) => number - differences[index]);
  const sameDifference = differences.length > 0 && differences.every((difference) => difference === differences[0]);
  const strictlyAscending = numbers.length > 1 && numbers.every((number, index) => index === 0 || number > numbers[index - 1]);
  const strictlyDescending = numbers.length > 1 && numbers.every((number, index) => index === 0 || number < numbers[index - 1]);
  const geometric = numbers.length > 1 && numbers[0] !== 0 && numbers.slice(1).every((number, index) => number / numbers[index] === numbers[1] / numbers[0]);
  const fibonacciLike = numbers.length >= 3 && numbers.slice(2).every((number, index) => number === numbers[index] + numbers[index + 1]);
  const secondDifferenceConstant = secondDifferences.length > 0 && secondDifferences.every((difference) => difference === secondDifferences[0]);

  let type = "No simple pattern detected.";
  if (numbers.length === 1) type = "Only one number was entered.";
  else if (sameDifference) type = "Arithmetic sequence.";
  else if (geometric) type = "Geometric sequence.";
  else if (fibonacciLike) type = "Fibonacci-like sequence.";
  else if (secondDifferenceConstant) type = "Constant second differences (quadratic pattern).";
  else if (strictlyAscending) type = "Strictly ascending sequence.";
  else if (strictlyDescending) type = "Strictly descending sequence.";

  return { type, differences, secondDifferences };
};


export const getNextNumOfSequence = (numbers, analysis) => {
  if (numbers.length < 2) return { value: null, pattern: "Insufficient data", explanation: "Enter at least two numbers." };
  const last = numbers[numbers.length - 1];
  const differences = analysis.differences;
  const second = analysis.secondDifferences;

  if (differences.every((difference) => difference === differences[0])) {
    return { value: last + differences[0], pattern: "Arithmetic", explanation: `The constant difference is ${differences[0]}.` };
  }
  if (numbers.length > 1 && numbers[0] !== 0 && numbers.slice(1).every((number, index) => number / numbers[index] === numbers[1] / numbers[0])) {
    const ratio = numbers[1] / numbers[0];
    return { value: last * ratio, pattern: "Geometric", explanation: `Each term is multiplied by ${ratio}.` };
  }
  if (numbers.length >= 3 && numbers.slice(2).every((number, index) => number === numbers[index] + numbers[index + 1])) {
    return { value: last + numbers[numbers.length - 2], pattern: "Fibonacci-like", explanation: "The next term is the sum of the previous two." };
  }
  if (second.length > 0 && second.every((difference) => difference === second[0])) {
    const nextDifference = differences[differences.length - 1] + second[0];
    return { value: last + nextDifference, pattern: "Constant second differences", explanation: `The next difference is estimated as ${nextDifference}.` };
  }
  return { value: null, pattern: "Unknown", explanation: "No simple rule was detected. Several different rules may fit these numbers." };
};
