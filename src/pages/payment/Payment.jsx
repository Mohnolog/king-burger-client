import "./Payment.css";
import { useEffect, useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
// Mis à jour avec le "C" majuscule pour correspondre exactement au dossier CheckoutForm
import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
import PropTypes from "prop-types";
import axios from "axios";

// Clé publique Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const Payment = ({ 
  url, 
  getTotalCartAmount, 
  cartItems, 
  products, 
  setCartItems, 
  token 
}) => {
  const [clientSecret, setClientSecret] = useState("");
  const totalAmount = getTotalCartAmount ? getTotalCartAmount() : 0;

  useEffect(() => {
    const fetchPaymentIntent = async () => {
      try {
        const response = await axios.post(`${url}/api/payment/payment`, {
          amount: totalAmount,
        });

        if (response.data.success) {
          setClientSecret(response.data.clientSecret);
        }
      } catch (error) {
        console.error("Erreur lors de l'initialisation du paiement :", error);
      }
    };

    if (totalAmount > 0) {
      fetchPaymentIntent();
    }
  }, [url, totalAmount]);

  const options = {
    clientSecret,
    appearance: {
      theme: "stripe",
    },
  };

  return (
    <main className="payment-page">
      <h2>Règlement de la commande</h2>
      <p>
        Total à payer : <strong>{totalAmount.toFixed(2)} €</strong>
      </p>

      {clientSecret ? (
        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm 
            url={url}
            cartItems={cartItems}
            products={products}
            getTotalCartAmount={getTotalCartAmount}
            setCartItems={setCartItems}
            token={token}
          />
        </Elements>
      ) : (
        <p>Chargement du module de paiement...</p>
      )}
    </main>
  );
};

Payment.propTypes = {
  url: PropTypes.string.isRequired,
  getTotalCartAmount: PropTypes.func.isRequired,
  cartItems: PropTypes.object.isRequired,
  products: PropTypes.array,
  setCartItems: PropTypes.func.isRequired,
  token: PropTypes.string,
};

export default Payment;