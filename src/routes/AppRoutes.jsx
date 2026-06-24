import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import About from "../pages/About";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/products"
        element={<Products />}
      />
      <Route
    path="/about"
    element={<About />}
    />
      <Route
        path="/products/:id"
        element={<ProductDetails />}
      />
    </Routes>
    
  );
}

export default AppRoutes;