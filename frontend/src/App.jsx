import { Routes, Route } from "react-router";
import Signup from "./pages/Signup";
import VerifyOtp from "./pages/VerifyOtp";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/common/ProtectedRoute";
import PublicRoute from "./components/common/PublicRoute";
import AccountLayout from "./components/layout/AccountLayout";
import PersonalDetails from "./pages/Account/PersonalDetails";
import MyAddresses from "./pages/Account/MyAddresses";
import Overview from "./pages/Account/Overview";
import { ToastContainer } from "react-toastify";
import AdminCategories from "./pages/Admin/AdminCategories";
import AdminLayout from "./pages/Admin/AdminLayout";


function App() {
  return (
    <>
    <Routes>
      <Route element={<PublicRoute tokenKey="token" redirectTo="/account" />}>
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      <Route element={<ProtectedRoute tokenKey="token" redirectTo="/login" />}>
        <Route path="/" element={<h1 className="p-6 text-2xl">User home</h1>} />
        <Route path="/account" element={<AccountLayout />}>
          <Route index element={<Overview />} />
          <Route path="details" element={<PersonalDetails />} />
          <Route path="addresses" element={<MyAddresses />} />
          <Route path="orders" element={<p>Coming soon</p>} />
          <Route path="wallet" element={<p>Coming soon</p>} />
        </Route>
      </Route>

      <Route element={<PublicRoute tokenKey="adminToken" redirectTo="/admin" />}>
        <Route path="/admin/login" element={<AdminLogin />} />
        
      </Route>

      <Route element={<ProtectedRoute tokenKey="adminToken" redirectTo="/admin/login" />}>
          <Route path="/admin" element={<AdminLayout />}>
            {/* index = what shows at exactly /admin */}
            <Route path="*" element={<p>Coming soon</p>} />
            <Route path="categories" element={<AdminCategories />} />
          </Route>
        </Route>
    </Routes>
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
    </>
  );
}

export default App;