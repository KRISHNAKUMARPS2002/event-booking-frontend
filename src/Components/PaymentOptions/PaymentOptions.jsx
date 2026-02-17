// src/Components/PaymentOptions/PaymentOptions.jsx
import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useAuth } from "../../context/AuthContext";
import { BsCreditCard2Back } from "react-icons/bs";
import { IoAdd, IoClose, IoTrashOutline } from "react-icons/io5";
import { FiLoader } from "react-icons/fi";

const API_BASE_URL = import.meta.env.VITE_API_URL;
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

// --- ADD CARD FORM COMPONENT ---
const AddCardForm = ({ onSuccess, onClose }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Get Client Secret from Backend
      const res = await fetch(`${API_BASE_URL}/api/payment/setup-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail: user.email }),
      });
      const data = await res.json();

      if (!data.success) throw new Error("Failed to initialize card setup");

      // 2. Confirm Card Setup with Stripe
      const result = await stripe.confirmCardSetup(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { email: user.email },
        },
      });

      if (result.error) {
        throw new Error(result.error.message);
      } else {
        // Success!
        onSuccess();
        onClose();
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 border border-gray-200 rounded-lg">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": { color: "#aab7c4" },
              },
              invalid: { color: "#9e2146" },
            },
          }}
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        disabled={!stripe || loading}
        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 flex justify-center"
      >
        {loading ? <FiLoader className="animate-spin text-xl" /> : "Save Card"}
      </button>
    </form>
  );
};

// --- MODAL WRAPPER ---
const ModalWrapper = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-scaleIn">
        <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <IoClose size={24} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
function PaymentOptions() {
  const { user } = useAuth();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch Saved Cards
  const fetchCards = async () => {
    if (!user?.email) return;
    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE_URL}/api/payment/saved-cards/${user.email}`,
      );
      const data = await res.json();
      if (data.success) {
        setCards(data.data);
      }
    } catch (error) {
      console.error("Error fetching cards:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, [user]);

  // Delete Card
  const handleDeleteCard = async (paymentMethodId) => {
    if (!window.confirm("Are you sure you want to remove this card?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/payment/remove-card`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentMethodId }),
      });
      const data = await res.json();
      if (data.success) {
        fetchCards(); // Refresh list
      }
    } catch (error) {
      alert("Failed to delete card");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Saved Cards</h2>
            <p className="text-gray-500 text-sm">Manage your payment methods</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
          >
            <IoAdd size={20} /> Add New Card
          </button>
        </div>

        {/* Card List */}
        {loading ? (
          <div className="text-center py-10">
            <FiLoader className="animate-spin text-3xl text-blue-500 mx-auto" />
          </div>
        ) : cards.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative group overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-bl-full opacity-50"></div>

                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl text-gray-600">
                      <BsCreditCard2Back />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 capitalize">
                        {card.card.brand}
                      </p>
                      <p className="text-gray-500 text-sm">
                        •••• •••• •••• {card.card.last4}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCard(card.id)}
                    className="text-gray-400 hover:text-red-500 transition p-2"
                    title="Remove Card"
                  >
                    <IoTrashOutline size={20} />
                  </button>
                </div>
                <div className="mt-4 flex justify-between items-center text-xs text-gray-400 relative z-10">
                  <span>
                    Expires {card.card.exp_month}/{card.card.exp_year}
                  </span>
                  <span className="uppercase font-semibold text-blue-500 bg-blue-50 px-2 py-1 rounded">
                    {card.card.funding}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <BsCreditCard2Back size={32} />
            </div>
            <h3 className="text-lg font-medium text-gray-900">
              No cards saved
            </h3>
            <p className="text-gray-500 text-sm mt-1">
              Add a card for faster checkout.
            </p>
          </div>
        )}
      </div>

      {/* Add Card Modal */}
      <ModalWrapper
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Card"
      >
        <Elements stripe={stripePromise}>
          <AddCardForm
            onSuccess={() => {
              fetchCards();
              alert("Card saved successfully!");
            }}
            onClose={() => setIsModalOpen(false)}
          />
        </Elements>
      </ModalWrapper>
    </div>
  );
}

export default PaymentOptions;
