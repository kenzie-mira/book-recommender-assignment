import { useState } from "react";

const InputCollector = ()=>{
    const [user, setUser] = useState({
        message: "",
        password: ""
    })

const handleChange = (e)=>{
    const name = e .target.name;
    const value = e.target.value;

    setUser((prev)=>({
        ...prev, [name]:value
    }))
}
    return (
      <>
        <form>
          <div>
            <label>Message:</label>
            <input type="text" name="message" onChange={handleChange} />
          </div>

          <div>
            <label>Password:</label>
            <input type="password" name="password" onChange={handleChange} />
            <span>
              {
                user.password.length == "0" ? null : user.password === "learning123" ? 
                <span style={{color: "green"}}>Success! You are an engineer</span> : <span style={{color: "red"}}>Keep typing</span>
              }
            </span>
          </div>

          <div>
            {user.password === "learning123" ? <p>{user.message}</p> : null}
          </div>
        </form>
      </>
    );
};

export default InputCollector;