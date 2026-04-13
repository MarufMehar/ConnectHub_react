import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../App.css";

function Toast({ message, type }) {
  return (
    <div className={`toast toast-${type}`}>
      {message}
    </div>
  );
}

function Signup() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [toast,setToast] = useState(null);

  const navigate = useNavigate();

  const handleSignup = async (e) => {

    e.preventDefault();

    try {

      const payload = {
        se:"re_us",
        data:{
          name,
          email,
          password
        }
      };

      const response = await fetch("http://localhost:5000/auth",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(payload)
      });

      const data = await response.json();

      if(!response.ok){
        throw new Error(data.msg || "Signup failed");
      }

      setToast({
        message:"Signup Successful",
        type:"success"
      });
setTimeout(()=>{
  setToast(null)
},3000);
      setTimeout(()=>{
        navigate("/");
      },2000);

    } 
    catch(err){

      setToast({
        message:"Signup Failed",
        type:"error"
      });
setTimeout(()=>{
  setToast(null)
},3000);
      console.error(err);
      setError(err.message);

    }

  };

  return(

    <div>

      {toast && <Toast message={toast.message} type={toast.type} />}

      <div className="login-container">

        <div className="login-box">

          <h2>Signup</h2>
          <form onSubmit={handleSignup}>

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button className="login-btn">
              Signup
            </button>

          </form>

          <p>
            Already have an account?
            <Link to="/" className="signup-link">
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>

  );

}

export default Signup;