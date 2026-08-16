import { useNavigate, useLocation } from "react-router-dom";
import "./PlaceOrder.css";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

const PlaceOrder = ({
  cartItems = {},
  products = [],
  getTotalCartAmount,
  setCartItems,
  url,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Récupération du ticket transmis après la validation Stripe
  const ticketFromPayment = location.state?.ticketNumber;

  // 1. CAS 1 : Commande payée -> Affichage du Ticket
  if (ticketFromPayment) {
    return (
      <div className="cart confirmation-screen" style={{ textAlign: "center", padding: "50px 20px" }}>
        <h1 style={{ color: "#27ae60", marginBottom: "15px" }}>Commande confirmée ! 🎉</h1>
        <p style={{ fontSize: "1.2rem", color: "#555" }}>Votre paiement a été accepté.</p>

        <div
          style={{
            margin: "30px auto",
            padding: "20px",
            border: "2px dashed #e74c3c",
            borderRadius: "10px",
            maxWidth: "350px",
            backgroundColor: "#fff5f5",
          }}
        >
          <h3 style={{ margin: "0 0 10px 0", color: "#333", fontSize: "1rem" }}>
            NUMÉRO DE COMMANDE
          </h3>
          <span style={{ fontSize: "3.5rem", fontWeight: "900", color: "#e74c3c" }}>
            #{ticketFromPayment}
          </span>
        </div>

        <p style={{ color: "#777", fontSize: "0.95rem" }}>
          Veuillez vous présenter au comptoir lors de l'affichage de votre numéro.
        </p>

        <button
          onClick={() => {
            if (setCartItems) setCartItems({});
            navigate("/");
          }}
          style={{
            marginTop: "25px",
            padding: "12px 25px",
            backgroundColor: "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "1rem",
          }}
        >
          Passer une autre commande
        </button>
      </div>
    );
  }

  // Préparation des éléments du panier
  const orderItems = Object.keys(cartItems)
    .map((itemId) => {
      const product = products.find((p) => (p._id || p.id) === itemId);
      if (product && cartItems[itemId] > 0) {
        return {
          _id: product._id || product.id,
          name: product.name,
          price: product.price,
          quantity: cartItems[itemId],
          image: product.image,
        };
      }
      return null;
    })
    .filter(Boolean);

  const totalAmount = getTotalCartAmount ? getTotalCartAmount() : 0;

  // 2. CAS 2 : Panier vide
  if (orderItems.length === 0 || totalAmount === 0) {
    return (
      <div className="cart empty-cart" style={{ textAlign: "center", padding: "50px 20px" }}>
        <h2>Votre panier est vide 🛒</h2>
        <p style={{ color: "#666", marginTop: "10px" }}>Ajoutez des produits pour passer une commande.</p>
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#333",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Retour au menu
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (orderItems.length === 0) {
      toast.error("Votre panier est vide");
      return;
    }
    navigate("/payment");
  };

  // 3. CAS 3 : Récapitulatif normal
  return (
    <form onSubmit={handleSubmit} className="cart">
      <h2>Récapitulatif de votre commande</h2>
      <br />
      <hr />

      <div className="cart-items">
        <div className="cart-items-title">
          <p>Produit</p>
          <p>Titre</p>
          <p>Prix</p>
          <p>Quantité</p>
          <p>Total</p>
        </div>
        <br />
        <hr />

        {products.map((item) => {
          const itemId = item._id || item.id;
          if (cartItems[itemId] > 0) {
            return (
              <div key={itemId}>
                <div className="cart-items-title cart-items-item">
                  <img
                    src={
                      item.image?.startsWith("http")
                        ? item.image
                        : `${url}/images/${item.image}`
                    }
                    alt={item.name}
                  />
                  <p>{item.name}</p>
                  <p>{Number(item.price).toFixed(2)} €</p>
                  <p>{cartItems[itemId]}</p>
                  <p>{(item.price * cartItems[itemId]).toFixed(2)} €</p>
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
          <h2>Total de la commande</h2>
          <div className="cart-total-details">
            <b>Montant total :</b>
            <b>{totalAmount.toFixed(2)} €</b>
          </div>
          <hr />
          <br />
          <button
            type="submit"
            className="validate-btn"
            disabled={orderItems.length === 0}
          >
            Accéder au paiement
          </button>
        </div>
      </div>
    </form>
  );
};

PlaceOrder.propTypes = {
  cartItems: PropTypes.object.isRequired,
  products: PropTypes.array,
  getTotalCartAmount: PropTypes.func.isRequired,
  setCartItems: PropTypes.func,
  url: PropTypes.string.isRequired,
};

export default PlaceOrder;