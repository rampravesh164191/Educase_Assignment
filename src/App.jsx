import CreateAccount from "./components/CreateAccount";
import Login from "./components/Login";
import Settings from "./components/Settings";
import Welcome from "./components/Welcome";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/settings" element={<Settings/>} />
        <Route path="/create_account" element={<CreateAccount/>} />
      </Routes>
    </BrowserRouter>
  )
}