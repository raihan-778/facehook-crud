import { Route, Routes } from "react-router-dom";
import "./App.css";
import { HomePage } from "./pages/HomePage";

import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { RegistrationPage } from "./pages/RegistrationPage";
import LoginPage from "./pages/authPage/LoginPage";

function App() {
  return (
    <Routes>
      <Route element={<HomePage />} path="/" exact />
      <Route element={<LoginPage />} path="/login" />
      <Route element={<RegistrationPage />} path="/Register" />
      <Route element={<ProfilePage />} path="/profile" />
      <Route element={<NotFoundPage />} path="*" />
    </Routes>
  );
}

export default App;
