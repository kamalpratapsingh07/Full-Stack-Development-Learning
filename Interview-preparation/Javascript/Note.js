// redcue method in js

// Q1
const numbers = [10, 20, 30, 40, 50];

const result = numbers.reduce((acc, curr, i) => {
    // console.log(acc + curr)
    return acc + curr
}, 0) // Initial value // if we didn't pass initial value then it takes from the first value of array as initial

console.log(result)

//Q2
const result = numbers.reduce((acc, curr) => {
    return acc + curr
}, 0)

console.log(result)

// Q3
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const UpperCase = months.map((month, index, array) => {
    return month.toLowerCase()
})

console.log(UpperCase)

// basic understanding of object

const fruits = ['Apple', 'Pineapple', 'Grapes', 'Dates', 'Orange', 'Fig']

const myfruit = fruits

myfruit.push('Guava')

const user1 = {
    Name: "Priay",
    Age:30,
    Education : "Graduate",
    CGPA : 90.98
}

const user2 = user1
user2.Lastname = 'Singh'
user2.Name = "Tanu"


// shallow copy
//behind the scene array is a object

const fruits = ['Apple', 'Pineapple', 'Grapes', 'Dates', 'Orange', 'Fig']


// we can use copy arrays and objects using spread operator and Object.assing()
// Q1
const myfruit = {}
Object.assign(myfruit, fruits)
const myfruit = {...fruits}

// Q2
const user1 = {
    Name: "Priay",
    Age:30,
    Education : "Graduate",
    CGPA : 90.98
}


const user2 = {...user1}
user2.Name = "Shivani"
user2.Age = 50
user2.Education = 'Post Graduate'

// How to create deep copy

const user1 = {
    name: "Kamal",
    age: 24,

    address: {
        city: "Lucknow",
        state: "UP"
    }
};

// const user2  = {...user1} shallow copy

const user2 = structuredClone(user1) // deep copy using in build javascript function

user2.address.city = "kanpur"
user2.address.state = "Madhya Pradesh"