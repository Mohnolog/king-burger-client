import "./Navbar.css";
import logo from "../../assets/logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import PropTypes from "prop-types";

const Navbar = ({ setCartItems, cartItems = {}, token, setUser }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const totalItemsCount = Object.values(cartItems).reduce(
    (acc, curr) => acc + curr,
    0
  );

  // Vérifie si l'utilisateur est sur /login ou /signup
  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  const handleLogout = () => {
    Cookies.remove("token", { path: "/" });
    localStorage.removeItem("userType");
    if (typeof setUser === "function") {
      setUser(null, null);
    }
    navigate("/login");
  };

  const handleResetCart = () => {
    if (typeof setCartItems === "function") {
      setCartItems({});
    }
  };

  return (
    <div className="navbar">
      <div className="navbar-logo-container">
        <Link to="/" onClick={handleResetCart}>
          <img src={logo} alt="KingBurger (démo)" className="logo" />
        </Link>

        {/* Condition côté gauche : Message sous le logo */}
        {isAuthPage ? (
          <p onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
            Commander sans se connecter
          </p>
        ) : (
          /* Toujours présent mais masqué si le panier est vide : la page ne descend pas au premier ajout */
          <p
            onClick={handleResetCart}
            style={{
              cursor: "pointer",
              visibility: totalItemsCount > 0 ? "visible" : "hidden",
            }}
          >
            Annuler la commande
          </p>
        )}
      </div>

      {/* 🟢 AJOUT : On masque tout le bloc de droite si on est sur la page de connexion / inscription */}
      {!isAuthPage && (
        <div className="navbar-right">
          {!token ? (
            <div className="navbar-auth-btns">
              <Link to="/login">
                <button className="btn-login">Connexion</button>
              </Link>
              <Link to="/signup">
                <button className="btn-signup">S'inscrire</button>
              </Link>
            </div>
          ) : (
            <button onClick={handleLogout} className="btn-logout">
              Déconnexion
            </button>
          )}
        </div>
      )}
    </div>
  );
};

Navbar.propTypes = {
  setCartItems: PropTypes.func,
  cartItems: PropTypes.object,
  token: PropTypes.string,
  setUser: PropTypes.func,
};

export default Navbar;
