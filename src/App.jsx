import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "../src/pages/landing";
import AuthPage from "../src/pages/AuthPage";
import UserHome from "./pages/UserHome";
import CodeEditor from "./pages/Codeeditor";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/admin";
import Index from './pages/Index'
export default function App() {
  const [openAuth, setOpenAuth] = React.useState(false);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/home" element={<UserHome/>} />
        <Route path="/codeforproblm/:_pid" element={<CodeEditor />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/oi" element={<Index />} />

      </Routes>
    </Router>
  );
}
