
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Register from "./pages/Register";
import OTPVerification from "./pages/OTPVerification";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          {/* Default Page */}
          <Route
            path="/"
            element={<Navigate to="/register" replace />}
          />

          {/* Register Page */}
          <Route
            path="/register"
            element={<Register />}
          />

          {/* OTP Verification Page */}
          <Route
            path="/verify-otp"
            element={<OTPVerification />}
          />

          {/* Unknown Routes */}
          <Route
            path="*"
            element={<Navigate to="/register" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
