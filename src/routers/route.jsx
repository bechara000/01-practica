import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "../pages/Home";
import { Login } from "../pages/Login";
import { ErrorPage } from "../pages/ErrorPage";
import { UseEffectPage } from "../pages/UseEffectPage";

export const MyRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<ErrorPage />} />
      <Route path="/useeffect" element={<UseEffectPage />} />
    </Routes>
  </BrowserRouter>
);
