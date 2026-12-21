// javascript-execution-flow

// Q7
//Closure in javascript

function outer() {
    let myname = "kamalpratapsingh";

    function inner() {
        console.log(myname)
        console.log('Hello from Inner function')
    }

    return inner;

}

const result = outer()
console.log(result())