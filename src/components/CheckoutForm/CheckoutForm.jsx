import "./CheckoutForm.css";
import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import PropTypes from "prop-types";

const CheckoutForm = ({ url, cartItems, products = [], getTotalCartAmount, setCartItems, token }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [message, setMessage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Préparation des articles pour le backend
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    setMessage(null);

    // 1. Validation du paiement auprès de Stripe
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/orders`,
      },
      redirect: "if_required",
    });

    if (error) {
      setMessage(error.message);
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        // 2. Enregistrement de la commande en BDD une fois le paiement réussi
        const orderData = {
          amount: Number(totalAmount.toFixed(2)),
          items: orderItems,
        };

        const config = {
          withCredentials: true,
          headers: token ? { token } : {},
        };

        const response = await axios.post(`${url}/api/orders`, orderData, config);

        if (response.data && response.data.success) {
          // 3. Réinitialisation du panier
          setCartItems({});
          
          // 4. Redirection vers la page de commande en transmettant le ticket
          navigate("/orders", {
            state: { ticketNumber: response.data.ticketNumber },
          });
        } else {
          setMessage(response.data?.message || "Erreur lors de la création de la commande.");
        }
      } catch (err) {
        console.error("Erreur backend :", err);
        setMessage("Paiement validé, mais impossible d'enregistrer la commande.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <PaymentElement />
      {message && <div className="payment-error" style={{ color: "red", marginTop: "10px" }}>{message}</div>}
      <button disabled={isProcessing || !stripe || !elements}>
        {isProcessing ? "Paiement en cours..." : "Payer maintenant"}
      </button>
    </form>
  );
};

CheckoutForm.propTypes = {
  url: PropTypes.string.isRequired,
  cartItems: PropTypes.object.isRequired,
  products: PropTypes.array,
  getTotalCartAmount: PropTypes.func.isRequired,
  setCartItems: PropTypes.func.isRequired,
  token: PropTypes.string,
};

export default CheckoutForm;