import "./FoodDisplay.css";
import DrinkItem from "../FoodItem/DrinkItem";

const DrinkDisplay = ({
  drinksList,
  addToCart,
  removeFromCart,
  cartItems,
}) => {
  return (
    <div className="food-display" id="drink-display">
      <h2>Nos boissons</h2>
      <div className="food-display-list">
        {/* Une seule accolade ici */}
        {(Array.isArray(drinksList) ? drinksList : []).map((item) => {
          return (
            <DrinkItem
              key={item._id}       /* Clef unique MongoDB */
              id={item._id}        /* ID transmis au composant enfant */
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

export default DrinkDisplay;

