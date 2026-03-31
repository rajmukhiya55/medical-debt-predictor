import "./styles/global.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Hospitals from "./pages/Hospitals";
import Treatments from "./pages/Treatments";
import RiskCalculator from "./pages/RiskCalculator";
import RiskResult from "./pages/RiskResult";
import Support from "./pages/Support";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
   return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* 🔒 Protected Routes */}

        {/* Main Flow */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="/hospitals" element={
          <ProtectedRoute>
            <Hospitals />
          </ProtectedRoute>
        } />

        <Route path="/treatments" element={
          <ProtectedRoute>
            <Treatments />
          </ProtectedRoute>
        } />

        {/* Risk Flow */}
        <Route path="/risk" element={
          <ProtectedRoute>
            <RiskCalculator />
          </ProtectedRoute>
        } />

        <Route path="/result" element={
          <ProtectedRoute>
            <RiskResult />
          </ProtectedRoute>
        } />

        {/* History */}
        <Route path="/history" element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        } />

        {/* Support & Dashboard */}
        <Route path="/support" element={
          <ProtectedRoute>
            <Support />
          </ProtectedRoute>
        } />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;