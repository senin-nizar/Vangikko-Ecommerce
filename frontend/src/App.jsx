import { Routes, Route } from "react-router";
import Signup from "./pages/Signup";
import VerifyOtp from "./pages/VerifyOtp";
import Login from "./pages/Login";

function App() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={<h1 className="p-6 text-2xl">You're logged in</h1>}
      />
    </Routes>
  );
}

export default App;
