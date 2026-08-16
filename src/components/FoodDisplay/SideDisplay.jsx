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
        {sidesList.map((item) => {
          return (
            <SideItem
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

export default SideDisplay;
