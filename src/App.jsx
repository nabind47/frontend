import { Route, Routes } from "react-router"


import AuthLayout from "./layouts/auth"
import MainLayout from "./layouts/main"

import HomePage from "./pages/home"
import ProductsPage from "./pages/products"

import LoginPage from "./pages/auth/login"
import RegisterPage from "./pages/auth/register"


const App = () => {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>


      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
      </Route>
    </Routes>
  )
}

export default App