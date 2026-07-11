import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const base_url = "http://localhost:8001/auth/";
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [email,setEmail]=useState("")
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

      if (!response.ok) {
        alert(data.detail || "Login failed");
        return;
      }

      localStorage.setItem("access", data.access);
      navigate("/dashboard", { replace: true });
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
