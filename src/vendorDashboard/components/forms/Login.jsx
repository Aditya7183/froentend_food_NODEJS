import React,{useState} from "react";
import { API_URL } from '../../data/apiPath';
const Login=({showWelcomeHandler})=>{

    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");

     const loginHandler=async(e)=>{
        e.preventDefault();
        try {
            const response =await fetch(`${API_URL}/vendor/login`,{
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({email,password})
            })
            const data = await response.json();
            if(response.ok){
                alert("Login Success");
                setEmail("");
                setPassword("");
                localStorage.setItem('loginToken',data.token)
                showWelcomeHandler()
            }
            const vendorId =data.vendorId
            console.log("checkcking for vendorId:",vendorId)
          const vendorResponse =await fetch(`${API_URL}/vendor/single-vendor/${vendorId}`)
          const vendorData =await vendorResponse.json()
          if(vendorResponse.ok){
            const vendorFirmId =vendorData.vendorFirmId;
            console.log("Checking for firmId",vendorFirmId);
            localStorage.setItem('firmId',vendorFirmId);
            window.location.reload();
          }
        } catch (error) {
            console.error(error);
        }
     }

    return(
        <div className="loginSection">
            
            <form className='authForm' onSubmit={loginHandler}>
                <h3>Vendor Login</h3>
                <label>Email</label>
                <input type="text" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="enter your email"></input> 
                 <label>Password</label>
                <input type="text" name='password' value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="enter your Password"></input> 
                <div className="btnSubmit">
                    <button type='submit' >Submit</button>
                </div>
            </form>

        </div>
    )
}
export default Login;