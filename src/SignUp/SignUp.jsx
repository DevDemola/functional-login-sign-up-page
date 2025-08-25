import { useState } from "react";
import "./SignUp.css";
import { FaRegEye,FaRegEyeSlash } from "react-icons/fa";

const SignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cPassword, setCPassword] = useState("");
  const [showPassword,setShowPassword]=useState(false);
  const [showCPassword,setShowCPassword]=useState(false);


  const HandleClick=()=>{
    console.log(firstName,lastName,email,password,cPassword)
  }
  return (
    <div className="Signup-Container">
        <h1>Sign up</h1>
        <p>create an account</p>
        <div className="Signup-wrapper">
      <input
        type="text"
        placeholder="FirstName"
        value={firstName}
        onChange={(e) => {
          setFirstName(e.target.value);
        }}
      />
      <input
        type="text"
        placeholder="LastName"
        value={lastName}
        onChange={(e) => {
          setLastName(e.target.value);
        }}
      />
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
        }}
      />
      <div className="password">
      <input
        type={showPassword?"text":"password"}
        placeholder="Password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      {showPassword?<FaRegEye className="icon" onClick={()=>setShowPassword(!showPassword)}/>:
      <FaRegEyeSlash className="icon"onClick={()=>setShowPassword(!showPassword)}/>}
      
      </div>
      <div className="password">
      <input
        type={showCPassword?"text":"password"}
        placeholder="Confirm Password"
        value={cPassword}
        onChange={(e) => {
          setCPassword(e.target.value);
        }}
      />
       {showCPassword?<FaRegEye className="icon" onClick={()=>setShowCPassword(!showCPassword)}/>:
      <FaRegEyeSlash className="icon"onClick={()=>setShowCPassword(!showCPassword)}/>}
      
      </div>
      <button className="btn" onClick={HandleClick}>Sign Up</button>
    </div>
    </div>
  );
};

export default SignUp;
