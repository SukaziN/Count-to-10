//Chapter 6 project: Recursive function
function increment(number) {
  if (number <= 10) {
    console.log(number);
  }
  increment(++number);
}
increment(2); //Works as expected but ends in RangeError: Maximum call stack size exceeded
