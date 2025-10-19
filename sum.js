function sumArray(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

// Example usage:
let arr = [5, 10, 15, 20];
let result = sumArray(arr);
console.log("Sum of array elements:", result);
