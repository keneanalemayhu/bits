// @/Root.tsx

import { Routes, Route, Navigate } from "react-router-dom"
import App from "./App"
import LoginForm from "./components/login-form"
import ForgotPassword from "./components/forgot-password"

export default function Root() {
  return (
    <Routes>
      <Route path="/" element={<LoginForm />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<App />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
