
import user_icon from '../Assets/person.png'
import password_icon from '../Assets/password.png'
import email_icon from '../Assets/email.png'
import './Login.css';
import { useState } from 'react';

export const Loginsignup = () => {
  const[action,setaction] = useState("Login");
  return (
    <div className='container'>
      <div className='header'>
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>
      <div className="inputs">
        {action==="Login" ? <div></div> : <div className="input">
          <img src={user_icon} alt="" />
          <input type="text" placeholder='Name' />
        </div> }
        
        <div className="input">
          <img src={password_icon} alt="" />
          <input type="email"  placeholder='Email'/>
        </div>
        <div className="input">
          <img src={email_icon} alt="" />
          <input type="password" placeholder='Password' />
        </div>
        {action==="sign up"? <div></div> : <div className="forget-Password">LostPassword?<span>Click Here!</span></div> }
        
        <div className="submit-contaiiner">
          <div className={action==="Login"?"submit gray": "submit"} onClick={()=>{setaction("sign up")}}>signup</div>
          <div className= {action==="sign up"?"submit gray": "submit"} onClick={()=>{setaction("Login")}}>Login</div>
        </div>
      </div>
    </div>
  )
}
export default Loginsignup