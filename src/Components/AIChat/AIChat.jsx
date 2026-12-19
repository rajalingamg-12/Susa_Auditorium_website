import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./AIChatN.css";

const SUSA_WHATSAPP_NUMBER = "918870995373";

const SUSA_WHATSAPP_MESSAGE =
  "Hello SUSA Thirumal Auditorium, I would like to know more details about booking an event.";

function AIChat() {
  const openWhatsApp = () => {
    const whatsappURL =
      `https://wa.me/${SUSA_WHATSAPP_NUMBER}` +
      `?text=${encodeURIComponent(SUSA_WHATSAPP_MESSAGE)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      className="susa-whatsapp-button"
      onClick={openWhatsApp}
      aria-label="Chat with SUSA Thirumal Auditorium on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="susa-whatsapp-pulse"></span>

      <FaWhatsapp className="susa-whatsapp-icon" />

      <span className="susa-whatsapp-tooltip">
        Chat with us on WhatsApp
      </span>
    </button>
  );
}

export default AIChat;