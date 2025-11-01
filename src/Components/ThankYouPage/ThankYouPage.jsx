import React from "react";
import "./ThankYouPage.css";

function ThankYouPage() {
  const companyPhone = "+971562393573";
  const orderMessage =
    sessionStorage.getItem("orderMessage") ||
    localStorage.getItem("lastOrderMessage");

  const handleSendWhatsApp = () => {
    if (!orderMessage) return alert("Order details missing.");

    const waLink = `https://wa.me/${companyPhone}?text=${encodeURIComponent(
      orderMessage
    )}`;
    // Open WhatsApp in a new tab
    window.open(waLink, "_blank");

    // Clear order data
    sessionStorage.removeItem("orderMessage");

    // Redirect current page to home/hero section
    window.location.href = "/";
  };

  return (
    <div className="hero-section">
      <h1>Thank You for Your Order!</h1>
      {orderMessage ? (
        <>
          <p>Your order was received successfully.</p>
          <button onClick={handleSendWhatsApp}>
            Send Order via WhatsApp
          </button>
        </>
      ) : (
        <p>No order details found. Please go back and place an order.</p>
      )}
    </div>
  );
}

export default ThankYouPage;
