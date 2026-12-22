import "./App.css";
// import Product from "./Product";
// import Student from "./Student";
// import Students from "./Students";

 import Child from "./Child";

 function App() {
    function showMessage(message) {
        console.log(message)
    }
    return(
        <div>
            <Child showMessage={showMessage} />
        </div>
    )
 }


export default App;