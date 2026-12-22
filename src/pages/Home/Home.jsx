import Header from "../../components/Header/Header";
import { Link } from "react-router-dom";
import "./Home.css";

import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import DrinkDisplay from "../../components/FoodDisplay/DrinkDisplay";
import SideDisplay from "../../components/FoodDisplay/SideDisplay";
import Cart from "../../components/Cart/Cart";

const Home = ({
  cartItems,
  burgersList,
  drinksList,
  sidesList,
  removeFromCart,
  getTotalCartAmount,
  addToCart,
  setCartItems,
}) => {
  // 1. On vérifie si le panier contient au moins 1 article
  const totalAmount = getTotalCartAmount ? getTotalCartAmount() : 0;
  const isCartHasItems = totalAmount > 0;
  const itemsCount = Object.values(cartItems).reduce((sum, n) => sum + n, 0);

  return (
    <div className="home">
      <Header />

      {/* 2. La colonne du panier est toujours réservée : la grille ne bouge pas au premier ajout */}
      <div className="home-content">
        
        {/* Catalogue de produits */}
        <div className="products-container">
          <FoodDisplay
            burgersList={burgersList}
            removeFromCart={removeFromCart}
            addToCart={addToCart}
            cartItems={cartItems}
          />

          <DrinkDisplay
            drinksList={drinksList}
            removeFromCart={removeFromCart}
            addToCart={addToCart}
            cartItems={cartItems}
          />

          <SideDisplay
            sidesList={sidesList}
            removeFromCart={removeFromCart}
            addToCart={addToCart}
            cartItems={cartItems}
          />
        </div>

        {/* Panier latéral : message d'accueil tant qu'il est vide */}
        {isCartHasItems ? (
          <div className="cart-container">
            <Cart
              cartItems={cartItems}
              burgersList={burgersList}
              drinksList={drinksList}
              sidesList={sidesList}
              removeFromCart={removeFromCart}
              getTotalCartAmount={getTotalCartAmount}
              setCartItems={setCartItems}
            />
          </div>
        ) : (
          <div className="cart-container cart-container-empty">
            <p className="cart-empty-title">Votre commande</p>
            <p>Appuyez sur + pour ajouter un produit</p>
          </div>
        )}
      </div>

      {/* Mobile et tablette : accès direct à la commande, sans défiler jusqu'en bas */}
      {isCartHasItems && (
        <Link to="/order" className="mobile-cart-bar">
          <span>Voir ma commande ({itemsCount})</span>
          <span>{totalAmount.toFixed(2)} €</span>
        </Link>
      )}
    </div>
  );
};

export default Home;