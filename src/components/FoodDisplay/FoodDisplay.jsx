import PropTypes from "prop-types";
import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";

// Affiche une catégorie de la carte et ses produits
const FoodDisplay = ({ title, products, cartItems, addToCart, removeFromCart }) => {
  return (
    <div className="food-display">
      <h2>{title}</h2>
      <div className="food-display-list">
        {products.map((item) => (
          <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
            cartItems={cartItems}
            removeFromCart={removeFromCart}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
};

FoodDisplay.propTypes = {
  title: PropTypes.string.isRequired,
  products: PropTypes.array.isRequired,
  cartItems: PropTypes.object.isRequired,
  addToCart: PropTypes.func.isRequired,
  removeFromCart: PropTypes.func.isRequired,
};

export default FoodDisplay;
