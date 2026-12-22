import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import "./Cart.css";

const Cart = ({
  cartItems,
  burgersList = [],
  drinksList = [],
  sidesList = [],
  removeFromCart,
  getTotalCartAmount,
}) => {
  // 1. On regroupe toutes les listes pour éviter de dupliquer le code HTML
  const allProducts = [...burgersList, ...drinksList, ...sidesList];
  
  // 2. On calcule le montant total
  const totalAmount = getTotalCartAmount ? getTotalCartAmount() : 0;

  // Optionnel : Si le panier est vide, tu peux cacher tout le composant
  if (totalAmount === 0) {
    return null; // Rien ne s'affiche à l'écran si le panier est vide !
  }

  return (
    <div className="cart sticky">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

        {/* Un seul .map() pour tous les produits */}
        {allProducts.map((item) => {
          // Utilisation de _id ou id selon ce qu'envoie ton backend
          const itemId = item._id || item.id;
          const quantity = cartItems[itemId];

          if (quantity > 0) {
            return (
              <div key={itemId}>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                  <p>{item.price.toFixed(2)} €</p>
                  <p>{quantity}</p>
                  <p>{(item.price * quantity).toFixed(2)} €</p>
                  <p className="cross" onClick={() => removeFromCart(itemId)}>
                    x
                  </p>
                </div>
                <hr />
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Votre commande</h2>
          <div className="cart-total-details">
            <b>Total</b>
            <b>{totalAmount.toFixed(2)} €</b>
          </div>

          <Link to="/order">
            <button className="validate-btn">
              Validez votre sélection
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

Cart.propTypes = {
  cartItems: PropTypes.object.isRequired,
  burgersList: PropTypes.array,
  drinksList: PropTypes.array,
  sidesList: PropTypes.array,
  removeFromCart: PropTypes.func.isRequired,
  getTotalCartAmount: PropTypes.func.isRequired,
};

export default Cart;
