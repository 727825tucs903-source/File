import React, { useState } from "react";

function SimpleLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cPassword, setCPassword] = useState("");
    const [error, setError] = useState({});
    
    const handleSubmit = (e) => {
        e.preventDefault();
        let newError ={};

        console.log(email,password,error)
        if(!email){
            console.log("Error:Email is required");
            newError.email="Email is required";
        }
        
        if(!password){
            console.log("Error:Password is required");
            //setError("Password is required");
            newError.password="Password is required";

        }
        else if(password.length<=5) newError.passwordLength="Enter 6 char Password "
        if(password!=cPassword) newError.passwordConfirm="Password not Matches"
        setError(newError);
        console.log(error);

    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login Form</h2>

            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.email}</p>}<br/>


            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.password}</p>}<br/>
            {error && <p style={{color:"red"}}>{error.passwordLength}</p>}<br/>
            <input
                type="password"
                placeholder="Confirm Password"
                value={cPassword}
                onChange={(e) => setCPassword(e.target.value)}
            />
            <br /><br />
            {error && <p style={{color:"red"}}>{error.passwordConfirm}</p>}<br/>


            <button type="submit">Login</button>
        </form>
    );
}

export default SimpleLogin;