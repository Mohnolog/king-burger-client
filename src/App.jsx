import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import Payment from "./pages/Payment/Payment";

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL || "http://localhost:3000";

  // --- Authentification Client ---
  const [token, setToken] = useState(Cookies.get("token") || null);
  const [userType, setUserType] = useState(localStorage.getItem("userType") || null);

  const setUser = (newToken, type) => {
    if (newToken) {
      Cookies.set("token", newToken, { expires: 7 });
      localStorage.setItem("userType", type || "User");
      setToken(newToken);
      setUserType(type || "User");
    } else {
      Cookies.remove("token");
      localStorage.removeItem("userType");
      setToken(null);
      setUserType(null);
    }
  };

  // --- Gestion du Panier & Produits ---
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Adapte l'URL si ton endpoint est /api/products/list
        const { data } = await axios.get(`${url}/api/products`);
        setProducts(data.data || data || []);
      } catch (error) {
        console.error("Erreur chargement produits :", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [url]);

  const safeProducts = Array.isArray(products) ? products : [];

  // Filtrage insensible à la casse et tolérant aux pluriels
  const burgersList = safeProducts.filter((p) => p.category?.toLowerCase().includes("burger"));
  const drinksList = safeProducts.filter((p) => p.category?.toLowerCase().includes("drink"));
  const sidesList = safeProducts.filter((p) => p.category?.toLowerCase().includes("side") || p.category?.toLowerCase().includes("accompagnement"));

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId] > 1) {
        updated[itemId] -= 1;
      } else {
        delete updated[itemId];
      }
      return updated;
    });
  };

  const getTotalCartAmount = () => {
    let total = 0;
    for (const itemId in cartItems) {
      const product = products.find((p) => p._id === itemId);
      if (product) {
        total += product.price * cartItems[itemId];
      }
    }
    return total;
  };

  return isLoading ? (
    <main>
      <p>Chargement des produits...</p>
    </main>
  ) : (
    <div className="app">
      <Router>
        <ToastContainer />
        <Navbar 
          setCartItems={setCartItems} 
          cartItems={cartItems}
          token={token} 
          setUser={setUser} 
          userType={userType} 
        />
 <Routes>
  <Route
    path="/"
    element={
      <Home
        url={url}
        burgersList={burgersList}
        drinksList={drinksList}
        sidesList={sidesList}
        cartItems={cartItems}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        setCartItems={setCartItems}
        getTotalCartAmount={getTotalCartAmount}
      />
    }
  />

  {/* ROUTE 1 : Pour le bouton "Validez votre sélection" (/order) */}
  <Route
    path="/order"
    element={
      <PlaceOrder
        cartItems={cartItems}
        products={products}
        getTotalCartAmount={getTotalCartAmount}
        setCartItems={setCartItems}
        url={url}
        token={token}
      />
    }
  />

  {/* ROUTE 2 : Pour le retour Stripe après paiement (/orders) */}
  <Route
    path="/orders"
    element={
      <PlaceOrder
        cartItems={cartItems}
        products={products}
        getTotalCartAmount={getTotalCartAmount}
        setCartItems={setCartItems}
        url={url}
        token={token}
      />
    }
  />

  <Route 
    path="/login" 
    element={<Login url={url} setUser={setUser} />} 
  />
  <Route 
    path="/signup" 
    element={<Signup url={url} setUser={setUser} />} 
  />
  <Route 
    path="/payment" 
    element={
      <Payment 
        url={url} 
        getTotalCartAmount={getTotalCartAmount} 
        cartItems={cartItems}
        products={products}
        setCartItems={setCartItems}
        token={token}
      />
    } 
  />
</Routes>
      </Router>
    </div>
  );
}

export default App;
