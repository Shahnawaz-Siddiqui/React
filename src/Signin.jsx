// import React from "react";
// import { Link } from "react-router-dom";
import './Signin.css';
// const Signin = () =>
// {
//     return(
//         <>
//         <div className="parent">
//             <div className="div1" >
//                 <span className="spin" style={{color:"#10B981"}}>₹</span>
//             </div>
//         </div>
//         <h4 style={{color:"black", fontWeight: "bold",marginLeft:"30vmax"}}>🪙Paisa.com</h4>

//            <div className="heading">
//             <h1>Welcome Back </h1>
//             <p>Please enter your credentials to access your<br/>account and daily cashflow</p>
//                  <div className="w3-container">
//             <form>
               
//                 <label style={{marginRight:"11vmax"}}> Email</label><br/>
//                 <input  type="email" title="Enter your email"/><br/>
//                 <label style={{marginRight: "10vmax"}}>Password</label><br/>
//                 <input  type="password" title="Enter strong password"/><br/><br/>

//                 <center><button className="create" >Log in →</button></center>
//             </form>
//             </div>
//             <center><p>Don't have an account?<Link to="/">style={{fontWeight:" bolder", textDecoration: "none"}}Sign up</Link></p></center>
//            </div>
//            <outlet/>
//         </>
//     );
// };

// export default Signin;

import React from "react";
import TextInput from './TextInput';



const Signin = () => {
 

  return (
    <div>   <h1>Signin page</h1>
   <br/>
   <form>
   <TextInput labelText=" Username" placeHolderText="Enter Username here" type="text"/>
  <br/>
   <label htmlFor="">
      Password:
      <input type="text" placeholder=" Enter password"/>
  </label>
  <br/>
  <button>Submit</button>
   </form>
     </div>

  );
};

export default Signin;