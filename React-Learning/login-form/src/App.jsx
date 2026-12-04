
import React, { useState } from "react";

const App = () => {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    function handlerChange(e) {
        const { name, value } = e.target;

        setFormData((prevFormData) => {
            return {
                ...prevFormData,
                [name]: value
            };
        });
    }

    function handlerSubmit(e) {
        e.preventDefault();

        console.log(formData);
    }

    return (
        <div>
            <div className="login">
                <h1>Login</h1>

                <form onSubmit={handlerSubmit}>

                    <label htmlFor="username">
                        Username :
                        <input
                            type="text"
                            id="username"
                            name="username"
                            onChange={handlerChange}
                            value={formData.username}
                        />
                    </label>

                    <br /><br />

                    <label htmlFor="email">
                        Email :
                        <input
                            type="email"
                            id="email"
                            name="email"
                            onChange={handlerChange}
                            value={formData.email}
                        />
                    </label>

                    <br /><br />

                    <label htmlFor="password">
                        Password :
                        <input
                            type="password"
                            id="password"
                            name="password"
                            onChange={handlerChange}
                            value={formData.password}
                        />
                    </label>

                    <br /><br />

                    <button type="submit">Submit</button>

                </form>
            </div>
        </div>
    );
};

export default App;
