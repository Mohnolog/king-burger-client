import "./FoodItem.css";
import { assets } from "../../assets/frontend_assets/assets";

const DrinkItem = ({
  id,
  name,
  price,
  image,
  removeFromCart,
  addToCart,
  cartItems,
}) => {
  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={image} alt="food-item-image" />
        {!cartItems[id] ? (
          <div className="food-item-counter-null">
            <p>{`0 quantity`}</p>

            <img
              className="add"
              onClick={() => addToCart(id)}
              src={assets.add_icon_white}
              alt="plus sign"
            />
          </div>
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="minus sign"
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="plus sign"
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating_starts" />
        </div>
        <p className="food-item-price">{price.toFixed(2)} €</p>
      </div>
    </div>
  );
};

export default DrinkItem;
