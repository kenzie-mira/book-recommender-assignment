import { useRef, useState } from "react";

const StateManagement = ()=>{
 
    const [userDetail, setUserDetail] = useState({
    Password: "",
    message: ""
  })

  const InputChange = (e)=>{
     const name = e.target.name;
     const value = e.target.value;
      setUserDetail({
        ...userDetail, [name]:value
      })

      console.log(name);
      console.log(value);

  }

  

    const [user, setUser] = useState({
      name: "Alex",
      age: 25,
      bio: "Frontend Developer",
    });

    const prevUserRef = useRef(user);

    const resetbtn = (e) => {
    e.preventDefault();

    setUser((prevUser) => {
      previousUser = useRef(prevUser).current
      console.log("Previous user:", previousUser);
      return { name: "", age: "", bio: "" };
    });
  }

    const changeHandler = (e) => {
      const name = e.target.name;

      const value = e.target.value;

      setUser((user) => ({
        ...user,
        [name]: value,
      }));

    };
  return (
    <>
      <form>
        <div>
          <label>Message</label>
          <input name="message" type="text" onChange={InputChange} />
        </div>

        <div>
          <label>password</label>
          <input name="password" type="password" onChange={InputChange} />
          <span>
            {userDetail.password == "learning123" ? (
              <span style={{ color: "green" }}>
                Success!You are a software Engineer
              </span>
            ) : (
              <span style={{ color: "red" }}>
                Keep typing the secret password
              </span>
            )}
          </span>
        </div>
        <div>
          {userDetail.password == "learning123" ? <p>{userDetail.message}</p> : <p></p>}

          {<span>{userDetail.message == " " ? <span></span> : <span></span>} </span>}
        </div>
      </form>

      {/* <form>
       
       <div>
          <label>Name</label>
          <input name="name" type="text" onChange={changeHandler} />
          <h1>{user.name}</h1>
        </div>

        <div>
          <label>Age</label>
          <input name="age" type="password" onChange={changeHandler} />
          <p>{user.age}</p>
        </div>

        <div>
          <label>Bio</label>
          <input name="bio" type="password" onChange={changeHandler} />
          <p>{user.bio}</p>
        </div>

        <button onClick={resetbtn}>Reset</button>
      </form> */}
    </>
  );
};

export default StateManagement;