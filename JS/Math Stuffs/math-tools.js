export const classifyNumbers = (numbers) => numbers.map((number) => {
  if (!Number.isInteger(number)) return `${number}: not an integer (prime/even/odd checks skipped).`;
  let isPrime = number > 1;
  for (let divisor = 2; divisor <= Math.sqrt(number) && isPrime; divisor++) {
    if (number % divisor === 0) isPrime = false;
  }
  const primeText = isPrime ? "prime" : (number > 1 ? "composite" : "neither prime nor composite");
  const parityText = number % 2 === 0 ? "even" : "odd";
  return `${number}: ${primeText}, ${parityText}`;
});

export const convertNumbers = (numbers) => numbers.map((number) => {
  const letter = Number.isInteger(number) && number >= 1 && number <= 26 ? String.fromCharCode(64 + number) : "-";
  return `${number}: binary ${number.toString(2)}, hexadecimal ${number.toString(16)}, letter ${letter}`;
});


export const transformNumbers = (numbers, transformation) => {
  switch (transformation) {
    case "double": return numbers.map((number) => number * 2);
    case "square": return numbers.map((number) => Math.pow(number, 2));
    case "reverse": return [...numbers].reverse();
    case "ascending": return [...numbers].sort((a, b) => a - b);
    case "descending": return [...numbers].sort((a, b) => b - a);
    case "cumulative": {
      let total = 0;
      return numbers.map((number) => (total += number));
    }
    default: return [...numbers];
  }
};
