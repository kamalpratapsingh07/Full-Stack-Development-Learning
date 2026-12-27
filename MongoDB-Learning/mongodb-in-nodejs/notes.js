console.dir(db)
console.log(show)
console.log(use)

//--------------------------------------------------------------------------------------//

use('todoApp');

// db.todos.insertOne({title:"Complete MongoDB", completed : "false"});
// console.log(db.todos.find())

const TaskCollection = db.getCollection('todos');


for (let i = 1; i<=10; i++) {
    TaskCollection.insertOne({title:`Task ${i}`,
     Completed : i % 2 === 0 ? "True" : "False"});    
}

console.log(db.todos.find());

//-------------------------------------------------------------------------------------------------------//

