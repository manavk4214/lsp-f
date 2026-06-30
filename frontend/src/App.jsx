import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./screens/home";
import Login from "./screens/login";
export default function App() {
  return (
    <div className="App">
      {/* BrowserRouter wraps the routes */}
      <BrowserRouter>
        <Routes>
          {/* Route defines the path and element */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
