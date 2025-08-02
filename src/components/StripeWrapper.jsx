import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext/AuthContext";

// Your Stripe publishable key
const stripePromise = loadStripe("pk_test_51RoU8GAU6A7JKpt70GbwPv4STf3iIEelz0WYeSrzqI2BaYWjVi0my2dt3wN6H6oJWUHih73VeZ6ndZHXfPZF3ur80076b4kOR1");

const CheckoutForm = ({ amount, handleRequest }) => {
  const { user } = useContext(AuthContext);
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch clientSecret from server
  useEffect(() => {
    if (amount > 0) {
      axios
        .post("https://assignment12-server-mocha.vercel.app/funds", {
          amount,
          user: { name: user.displayName, email: user.email },
        })
        .then(({ data }) => {
          if (data?.clientSecret) {
            setClientSecret(data.clientSecret);
            console.log("Received clientSecret:", data.clientSecret);
          } else {
            console.error("Client secret not returned from server");
          }
        })
        .catch((err) => console.error("Payment Intent error:", err));
    }
  }, [amount, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      console.error("Stripe, Elements, or clientSecret not ready.");
      return;
    }

    setLoading(true);

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    if (result.error) {
      console.error("Payment Error:", result.error.message);
      alert(`Payment failed: ${result.error.message}`);
    } else if (result.paymentIntent.status === "succeeded") {
      alert("🎉 Payment successful!");
      handleRequest(); // Save donor data in DB
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button
        className="p-2 bg-green-600 mt-2 rounded-xl text-white"
        type="submit"
        disabled={!stripe || !clientSecret || loading}
      >
        {loading ? "Processing..." : "Confirm Donation"}
      </button>
    </form>
  );
};

const StripeWrapper = ({ amount, handleRequest }) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm handleRequest={handleRequest} amount={amount} />
  </Elements>
);

export default StripeWrapper;


