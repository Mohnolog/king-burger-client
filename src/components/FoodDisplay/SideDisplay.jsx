import "./FoodDisplay.css";
import SideItem from "../FoodItem/SideItem";

const SideDisplay = ({
  sidesList,
  addToCart,
  removeFromCart,
  cartItems,
}) => {
  return (
    <div className="food-display" id="side-display">
      <h2>Accompagnements</h2>
      <div className="food-display-list">
        {/* ✅ Sécurisation de sidesList */}
        {(Array.isArray(sidesList) ? sidesList : []).map((item) => {
          return (
            <SideItem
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

export default SideDisplay;
