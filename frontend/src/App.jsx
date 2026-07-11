import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./screens/home";
import Login from "./screens/login";
import Dashboard from "./screens/dashboard";
import ProtectedRoute from "./components/protected";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  );
}
