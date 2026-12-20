// Post-increment (a++)
// In post-increment, JavaScript uses the current value first and increments it afterward.
// Remember: Post-increment returns the original value before incrementing.

let a = 10;
console.log("Before run A", a);

let result = a++;

console.log("Result : ", result);
console.log("A", a)

let x = 100;
let post_inc = x++;
console.log(post_inc)

console.log(x)

// Pre-increment (++a)
// In pre-increment, JavaScript increments the value first and then returns the updated value.
let y = 100;
let pre_inc = ++y;

console.log(pre_inc)
console.log(y)

let ab = 10;

let finalresult = ++ab;

console.log("Result:", result);
console.log("A:", ab);

let visits = 100;

visits++;

console.log("Total visits:", visits);

let n = 5;

console.log(n++);
console.log(n);

