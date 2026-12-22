import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ cartItems, burgersList, addToCart, removeFromCart }) => {
  return (
    <div className="food-display" id="food-display">
      <h2>Nos burgers</h2>
      <div className="food-display-list">
        {/* ✅ Ajout de Array.isArray pour éviter le crash si la liste est indéfinie */}
        {(Array.isArray(burgersList) ? burgersList : []).map((item) => {
          return (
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
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
