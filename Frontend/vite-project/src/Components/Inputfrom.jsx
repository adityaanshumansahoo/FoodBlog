import React,{useState} from "react";
import axios from "axios";

const Inputfrom = (setisOpen) => {
const [Email, setEmail] = useState("");
const [Password, setPassword] = useState('');
const [Login, setLogin] = useState(false);
const [error, seterror] = useState("");

async function handelsubmit(e) {
  e.preventDefault()
  let endpoint=(Login) ? "singup":"login" ;
  console.log(endpoint)
  axios.post(`http://localhost:8000/${endpoint}`,{Email,Password})
  .then((res)=>{
    localStorage.setItem("token",res.data.token)
    localStorage.setItem("user",JSON.stringify(res.data.user))
    setisOpen(false);
  })
  .catch((err)=>{
    seterror(err.response?.data?.error)
    
  })
 
  
}
  
  return (
    <form onSubmit={handelsubmit} >
      <div className="from">
        <div className="from-control">
         <div className='form'  onSubmit={handelsubmit}>
            <div className='form-control'>
                <label>Email</label>
                <input type="email" className='input' onChange={(e)=>setEmail(e.target.value)} value={Email} ></input>
            </div>
            <div className='form-control'>
                <label>Password</label>
                <input type="password" className='input' onChange={(e)=>setPassword(e.target.value)} value={Password} ></input>
            </div>
            <button onClick={()=>setisOpen(true)} type='submit'>{(Login) ? "SingUp":"Login"}</button>
              {(error!="")&& <h6 className="error">{error}</h6>}
            <p onClick={()=>setLogin(pre=>!pre)} >{(Login) ? "I Already Have An Account":"Create New Account"}</p>
        </div>
        </div>
      </div>
    </form>
  );
};

export default Inputfrom;
