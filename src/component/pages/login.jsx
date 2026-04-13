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

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast,setToast] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();
    setLoading(true);

    try {

      const payload = {
        se: "lo_us",
        data: {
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
        throw new Error(data.msg || "Login failed");
      }

      localStorage.setItem("token",data.token);

      setToast({
        message:"Login Successful",
        type:"success"
      });
      

      setTimeout(()=>{
        navigate("/dashboard");
      },1500);

    }
    catch(err){

      setToast({
        message:err.message,
        type:"error"
      });
setTimeout(()=>{
  setToast(null)
},3000);
    }
    finally{
      setLoading(false);
    }

  };

  return (

    <div>

      {toast && <Toast message={toast.message} type={toast.type} />}

      <div className="login-container">

        <div className="login-box">

          <h2>Login</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />

            <button className="login-btn" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p>
            Don't have an account?
            <Link to="/signup">
              Signup
            </Link>
          </p>

        </div>

      </div>

    </div>

  );

}

export default Login;