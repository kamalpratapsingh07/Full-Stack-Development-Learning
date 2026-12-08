import { useState } from "react";


function App() {
const [formData, setformData] = useState({firstname:"", lastname:"", email:"", password:""})

  function handlerChange(e) {
    const {name, value} = e.target

    setformData((previousValue) => {
      return{
        ...previousValue,
        [name] : value
      }
    })
  }

  function handlerSubmit(e) {
    e.preventDefault()

    console.log(formData)
  }
  return (
    <form onSubmit={handlerSubmit}>
      <h1>Create your Account</h1>
      <div className="form-group">
        <label htmlFor="firstname">FirstName : </label>
        <input
        type="text" 
        name="firstname"
        value={formData.firstname}
        id="firstname"
        onChange={handlerChange}
        placeholder="Enter the first name"
      />
      </div>

      <div className="form-group">
        <label htmlFor="lastname">LastName : </label>
      <input
        type="text" 
        name="lastname"
        id="lastname"
        value={formData.lastname}
        onChange={handlerChange}
        placeholder="Enter the last name"
      />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email : </label>
      <input
        type="email"
        name="email"
        id="email"
        value={formData.email}
        onChange={handlerChange}
        placeholder="Enter the Email id"
      />
      </div>

      <div className="form-group">
        <label htmlFor="password">Password : </label>
      <input 
        type="password"
        name="password"
        value={formData.password}
        id="password"
        onChange={handlerChange}
        placeholder="Enter the password"
      />
      </div>
      <button type="submit">Sign Up</button>
      <button type="submit">Login Here</button>
    </form>
  );
}

export default App;