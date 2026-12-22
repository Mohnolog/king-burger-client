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

// Utilisées si l'API des catégories ne répond pas
const defaultCategories = [
  { slug: "burgers", name: "Burgers" },
  { slug: "drinks", name: "Boissons" },
  { slug: "sides", name: "Accompagnements" },
];

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL || "https://king-burger-back-end.onrender.com";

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
  const [categories, setCategories] = useState(defaultCategories);
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState({});
  const [serverIsWaking, setServerIsWaking] = useState(false);

  useEffect(() => {
    // Render gratuit s'endort : on prévient si la réponse tarde
    const timer = setTimeout(() => setServerIsWaking(true), 3000);

    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${url}/api/categories`);
        setCategories(res.data.data);
      } catch (error) {
        console.error("Erreur de chargement des catégories :", error);
      }
    };

    const fetchProducts = async () => {
      try {
        let res;
        // Teste /api/products, et bascule sur /api/products/list si nécessaire
        try {
          res = await axios.get(`${url}/api/products`);
        } catch {
          res = await axios.get(`${url}/api/products/list`);
        }

        const dataArray = res.data.data || res.data.products || res.data;
        console.log("Données brutes reçues du serveur :", dataArray);
        setProducts(Array.isArray(dataArray) ? dataArray : []);
      } catch (error) {
        console.error("Erreur de chargement des produits :", error);
      }
    };

    // On attend les deux réponses pour afficher la carte en une seule fois
    Promise.all([fetchProducts(), fetchCategories()]).finally(() => {
      clearTimeout(timer);
      setIsLoading(false);
    });
    return () => clearTimeout(timer);
  }, [url]);

  const safeProducts = Array.isArray(products) ? products : [];

  // Une section par catégorie : celles sans produit ne sont pas affichées
  const sections = categories
    .map((category) => ({
      ...category,
      products: safeProducts.filter((p) => p.category === category.slug),
    }))
    .filter((section) => section.products.length > 0);

  // Un produit sans catégorie connue reste commandable
  const otherProducts = safeProducts.filter(
    (p) => !categories.some((category) => category.slug === p.category)
  );
  if (otherProducts.length > 0) {
    sections.push({ slug: "__other", name: "Autres produits", products: otherProducts });
  }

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
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <p>Chargement des produits...</p>
      {serverIsWaking && (
        <p role="status" style={{ marginTop: "1rem", color: "#666" }}>
          Le serveur démarre, cela peut prendre environ une minute…
        </p>
      )}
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
                sections={sections}
                products={safeProducts}
                cartItems={cartItems}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                setCartItems={setCartItems}
                getTotalCartAmount={getTotalCartAmount}
              />
            }
          />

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