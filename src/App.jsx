import React from "react";
import Auth from "./Components/Auth";
import Home from "./Components/Home";
import Checkout from "./Components/Checkout";
import Navbar from "./Components/Navbar";
import { useAuth} from "./context/Authcontext";
import Productdetail from "./Components/Productdetail";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/Authcontext";
import { CartProvider} from "./context/cartContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/products/:id" element={<Productdetail />} />
        </Routes>
      </div>
      </CartProvider>
    </AuthProvider>
  );
}
export default App;