import "./FoodDisplay.css";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ cartItems, burgersList, addToCart, removeFromCart }) => {
  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes</h2>
      <div className="food-display-list">
        {burgersList.map((item) => {
          return (
            <FoodItem
              key={item._id}       // Utilise _id au lieu de index
              id={item._id}        // Utilise _id au lieu de item.id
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
