import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavbarComponent from "./NavbarComponent";

const SignInComponent = () => {
    let[email, getEmail] = useState("");
    let[password, getPassword] = useState("");

    let[loading, setLoading] = useState("");
    let[error, setError] = useState("");
    let[success, setSuccess] = useState("");

    // hook usenavigate for automaticallynchange the route/url
    let navigator = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading("Please wait...");

        try {
            // create the form data
            const user_data = new FormData();

            // add thr email and password to user data
            user_data.append("email", email);
            user_data.append("password", password);


            // use axios to send data to servre/ backend & get response
            const response = await axios.post("https://kvictor.alwaysdata.net/api/signin", user_data)
            console.log(response);
            if(response.data.user){
                setLoading("")
                setSuccess(response.data.message);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                navigator("/");
            }else{
                setLoading("")
                setError(response.data.message)
            }
        } catch (error) {
            setLoading("")
            setError(error.message);
        }
    };

    return (
        <div className="row justify-content-center mt-4">
            <NavbarComponent/>
            <div className="col-md-6 card shadow p-4">
                <h2>Sign In</h2>
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-warning">{error}</h5>
                <h5 className="text-warning">{success}</h5>
                <form onSubmit={handleSubmit}>
        
                     <input type="email"
                       className="form-control my-3"
                        placeholder="Enter email" 
                        required
                        onChange={(e)=>{getEmail(e.target.value)}}
                        value={email}/>
                        

                      <input type="password"
                       className="form-control my-3"
                        placeholder="Password"
                        required
                        onChange={(e)=>{getPassword(e.target.value)}}
                        value={password}/>  
                        <br />
                        <button className="btn btn-primary">Sign In</button>
                        <br />
                        <Link to="/signin">Don't have an account? Sign Up</Link>
                        
                    
                </form>
            </div>
            
        </div>
    )
}

export default SignInComponent;