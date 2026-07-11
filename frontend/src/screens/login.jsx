import { useState } from "react";

const base_url = "http://192.168.1.16:8001/auth/api/";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email,setEmail]=useState("login")
  const [activeTab, setActiveTab] = useState("login");


    const login = async (e) => {
        e.preventDefault();

        const response = await fetch(`${base_url}${activeTab}/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username,
                password,
            }),
        });

        const data = await response.json();
        console.log(data);

        localStorage.setItem("token", data.access); // <-- JWT returns "access"
    };

    return (
        <div className="home">
            <div className="login_container">
          <div className="left">
            <h1>
              {activeTab === "login" ? "Login" : "Signup"}</h1>
          </div>

                <form className="login_form">
                  <div className="choices">
                      <p
                          className={activeTab === "login" ? "active" : ""}
                          onClick={() => setActiveTab("login")}
                      >
                          Login
                      </p>
                      <p
                          className={activeTab === "signup" ? "active" : ""}
                          onClick={() => setActiveTab("signup")}
                      >
                          Signup
                      </p>
                  </div>
            <div className="inputs">
              {activeTab === "signup" && <input type="email" placeholder="Email address" onChange={(e)=>setEmail(e.target.value)}></input>}
                    <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
                    <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />


                  </div>

                    <button onClick={login}>
                        {activeTab === "login" ? "Login" : "Signup"}
                    </button>
                </form>
            </div>
        </div>
    );
}
