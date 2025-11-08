import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import SignIn from "./components/auth/SignIn";
import { Toaster } from "./components/ui/sonner";
import { SignupForm } from "./components/auth/SignUp";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/signin" replace />} />

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
      </Routes>

      <Toaster />
    </>
  );
}

export default App;
