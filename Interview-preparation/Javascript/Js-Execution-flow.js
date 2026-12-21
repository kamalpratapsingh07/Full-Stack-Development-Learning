// Q1.
console.log('A')
console.log('B')

setTimeout(() => {
    console.log('C')
}, 0);

console.log('D')

// Q2
console.log('A');

const promise = new Promise((resolve, reject) => {
    console.log('B');
    resolve();
});

promise.then(() => {
    console.log('C');
});

console.log('D');

// Q3
console.log('start');

async function getData() {
    console.log("Inside function");

    await Promise.resolve();

    console.log('After await');
}

getData();

console.log('End');

// Q4
console.log("Request started");

fetch("https://countries.dev/countries")
    .then((response) => response.json())
    .then((data) => {
        console.log(data);
    });

console.log("Request completed");

// Q5
console.log('Start setInterval function');

// setInterval(() => {
//     console.log("Hello world")
// }, 1000)

// Q6
let count = 0;

const timer = setInterval(() => {
   count++
   console.log(count)

   if(count === 10) {
    clearInterval((timer))
    console.log('Timer End')
   }

   
}, 1000);

