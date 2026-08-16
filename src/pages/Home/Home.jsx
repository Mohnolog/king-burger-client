import Header from "../../components/Header/Header";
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

  return (
    <div className="home">
      <Header />

      {/* 2. On ajoute une classe dynamique 'has-cart' si le panier contient des articles */}
      <div className={`home-content ${isCartHasItems ? "has-cart" : ""}`}>
        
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

        {/* Panier latéral : ne s'affiche que s'il y a des articles */}
        {isCartHasItems && (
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
        )}
      </div>
    </div>
  );
};

export default Home;