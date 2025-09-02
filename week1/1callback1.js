function square(n) {
    return n * n;
}
function cube (n) {
    return n*n*n;
}
// call back abstraction
function sumOfSomething(a,b, fn) {
    return fn(a) + fn (b);
}

const result = sumOfSomething(2, 4, square);  // call back funtion call
console.timeLog(result)