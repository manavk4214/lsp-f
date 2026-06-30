import { useState } from "react";

const base_url = "http://192.168.1.16:8000/auth/api/";
export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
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
                <div className="right"></div>

                <form className="login_form">
                    <div className="choice">
                        <p onClick={() => setActiveTab("login")}>Login</p>
                        <p onClick={() => setActiveTab("signup")}>Signup</p>
                    </div>

                    <input
                        type="text"
                        placeholder="Username"
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button onClick={login}>
                        {activeTab === "login" ? "Login" : "Signup"}
                    </button>
                </form>
            </div>
        </div>
    );
}