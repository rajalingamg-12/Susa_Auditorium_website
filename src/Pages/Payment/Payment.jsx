// import React, { useEffect, useMemo, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import {
//   FiArrowLeft,
//   FiArrowRight,
//   FiCalendar,
//   FiCheckCircle,
//   FiCreditCard,
//   FiMapPin,
//   FiPhone,
//   FiShield,
//   FiUser,
//   FiSearch,
//   FiCopy,
// } from "react-icons/fi";

// import {
//   getPaymentDetails,
//   submitPaymentReference,
// } from "../../utils/susaBookingApi";

// import "./Payment.css";

// function Payment() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const booking = location.state?.booking || null;

//   const searchParams = new URLSearchParams(location.search);
//   const urlDate = searchParams.get("date");

//   const [bookingId, setBookingId] = useState(
//     booking?.bookingId || ""
//   );

//   const [phone, setPhone] = useState(
//     booking?.phone || ""
//   );

//   const [paymentDetails, setPaymentDetails] = useState(null);

//   const [paymentMethod, setPaymentMethod] = useState("");

//   const [transactionId, setTransactionId] = useState("");

//   const [loading, setLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const [error, setError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");

//   const [referenceSubmitted, setReferenceSubmitted] = useState(false);

//   const [offlineSelected, setOfflineSelected] = useState(false);

//   const eventDate =
//     paymentDetails?.eventDate ||
//     booking?.eventDate ||
//     urlDate ||
//     "";

//   const formattedDate = useMemo(() => {
//     if (!eventDate) {
//       return "Date not selected";
//     }

//     const date = new Date(`${eventDate}T00:00:00`);

//     if (Number.isNaN(date.getTime())) {
//       return eventDate;
//     }

//     return date.toLocaleDateString("en-IN", {
//       weekday: "long",
//       day: "2-digit",
//       month: "long",
//       year: "numeric",
//     });
//   }, [eventDate]);

//   const formatAmount = (amount) => {
//     return Number(amount || 0).toLocaleString("en-IN", {
//       style: "currency",
//       currency: "INR",
//       minimumFractionDigits: 2,
//     });
//   };

//   /* =========================================================
//      AUTOMATIC BOOKING LOOKUP
//   ========================================================= */

//   useEffect(() => {
//     if (booking?.bookingId && booking?.phone) {
//       handleBookingLookup(
//         booking.bookingId,
//         booking.phone
//       );
//     }
//     // Run automatic lookup when the page loads.
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   /* =========================================================
//      LOOK UP BOOKING PAYMENT DETAILS
//   ========================================================= */

//   const handleBookingLookup = async (
//     id = bookingId,
//     mobile = phone
//   ) => {
//     if (!id.trim()) {
//       setError("Please enter your Booking ID.");
//       return;
//     }

//     if (!/^[0-9]{10}$/.test(mobile.trim())) {
//       setError("Please enter your registered 10-digit phone number.");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setSuccessMessage("");
//     setPaymentDetails(null);
//     setReferenceSubmitted(false);
//     setPaymentMethod("");

//     try {
//       const result = await getPaymentDetails(
//         id.trim(),
//         mobile.trim()
//       );

//       setPaymentDetails(result);
//       setBookingId(result.bookingId || id.trim());
//       setPhone(mobile.trim());
//     } catch (err) {
//       setError(
//         err.message ||
//         "Unable to find your booking. Please check your Booking ID and phone number."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* =========================================================
//      UPI PAYMENT LINK
//   ========================================================= */

//   const advanceAmount = Number(
//     paymentDetails?.advanceAmount || 0
//   );

//   const totalAmount = Number(
//     paymentDetails?.totalAmount || 0
//   );

//   const balanceAmount = Number(
//     paymentDetails?.balanceAmount || 0
//   );

//   const upiLink = useMemo(() => {
//     if (!paymentDetails || advanceAmount <= 0) {
//       return "";
//     }

//     const params = new URLSearchParams({
//       pa: "susmarriagehall@iob",
//       pn: "S U S A THIRUMAL AUDITORIUM",
//       am: advanceAmount.toFixed(2),
//       cu: "INR",
//       tn: `SUSA Booking ${paymentDetails.bookingId}`,
//     });

//     return `upi://pay?${params.toString()}`;
//   }, [paymentDetails, advanceAmount]);

//   /* =========================================================
//      COPY UPI ID
//   ========================================================= */

//   const handleCopyUpi = async () => {
//     try {
//       await navigator.clipboard.writeText(
//         "susmarriagehall@iob"
//       );

//       setSuccessMessage("UPI ID copied successfully.");
//     } catch {
//       setError("Unable to copy UPI ID. Please copy it manually.");
//     }
//   };

//   /* =========================================================
//      SUBMIT UPI TRANSACTION REFERENCE
//   ========================================================= */

//   const handleSubmitReference = async () => {
//     if (!transactionId.trim()) {
//       setError("Please enter your UPI transaction reference number.");
//       return;
//     }

//     if (transactionId.trim().length < 6) {
//       setError("Please enter a valid transaction reference number.");
//       return;
//     }

//     setSubmitting(true);
//     setError("");
//     setSuccessMessage("");

//     try {
//       await submitPaymentReference(
//         paymentDetails.bookingId,
//         phone.trim(),
//         transactionId.trim()
//       );

//       setReferenceSubmitted(true);

//       setSuccessMessage(
//         "Your transaction reference has been submitted. Payment is pending admin verification."
//       );
//     } catch (err) {
//       setError(
//         err.message ||
//         "Unable to submit your transaction reference. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   /* =========================================================
//      BACK BUTTON
//   ========================================================= */

//   const handleBack = () => {
//     if (booking) {
//       navigate("/booking", {
//         state: { booking },
//       });

//       return;
//     }

//     navigate(
//       eventDate
//         ? `/booking?date=${encodeURIComponent(eventDate)}`
//         : "/booking"
//     );
//   };

//   /* =========================================================
//      MAIN PAGE
//   ========================================================= */

//   return (
//     <main className="susa-payment-page">

//       {/* HERO */}

//       <section className="susa-payment-hero">
//         <div className="susa-payment-hero-content">

//           <span>SUSA THIRUMAL AUDITORIUM</span>

//           <h1>
//             Complete Your
//             <strong>Booking</strong>
//           </h1>

//           <p>
//             Check your booking details and complete
//             your advance payment.
//           </p>

//         </div>
//       </section>

//       {/* MAIN SECTION */}

//       <section className="susa-payment-section">

//         <div className="susa-payment-container">

//           {/* LEFT SIDE */}

//           <div className="susa-payment-details">

//             <span className="susa-payment-label">
//               BOOKING PAYMENT
//             </span>

//             <h2>
//               Your Booking
//               <strong>Details</strong>
//             </h2>

//             <div className="susa-payment-summary">

//               <div className="susa-summary-item">
//                 <div className="susa-summary-icon">
//                   <FiCalendar />
//                 </div>

//                 <div>
//                   <span>EVENT DATE</span>
//                   <strong>{formattedDate}</strong>
//                 </div>
//               </div>

//               <div className="susa-summary-item">
//                 <div className="susa-summary-icon">
//                   <FiUser />
//                 </div>

//                 <div>
//                   <span>CUSTOMER</span>
//                   <strong>
//                     {paymentDetails?.customerName ||
//                       booking?.customerName ||
//                       "Guest"}
//                   </strong>
//                 </div>
//               </div>

//               <div className="susa-summary-item">
//                 <div className="susa-summary-icon">
//                   <FiCalendar />
//                 </div>

//                 <div>
//                   <span>EVENT TYPE</span>
//                   <strong>
//                     {paymentDetails?.eventType ||
//                       booking?.eventType ||
//                       "Event Booking"}
//                   </strong>
//                 </div>
//               </div>

//               {(paymentDetails?.bookingId || booking?.bookingId) && (
//                 <div className="susa-summary-item">
//                   <div className="susa-summary-icon">
//                     <FiCheckCircle />
//                   </div>

//                   <div>
//                     <span>BOOKING ID</span>
//                     <strong>
//                       {paymentDetails?.bookingId ||
//                         booking?.bookingId}
//                     </strong>
//                   </div>
//                 </div>
//               )}

//             </div>

//             <div className="susa-payment-contact">

//               <span>BOOKING CONTACT</span>

//               <div>
//                 <FiPhone />
//                 <strong>
//                   {paymentDetails?.phone ||
//                     booking?.phone ||
//                     phone ||
//                     "Phone number"}
//                 </strong>
//               </div>

//               {booking?.email && (
//                 <div>
//                   <FiCreditCard />
//                   <strong>{booking.email}</strong>
//                 </div>
//               )}

//             </div>

//             <button
//               type="button"
//               onClick={handleBack}
//               className="susa-payment-back"
//             >
//               <FiArrowLeft />
//               <span>Back to Booking Details</span>
//             </button>

//           </div>

//           {/* RIGHT SIDE */}

//           <div className="susa-payment-card">

//             <div className="susa-payment-card-heading">

//               <span>PAYMENT PORTAL</span>

//               <h3>Find Your Booking</h3>

//               <p>
//                 Enter your Booking ID and registered
//                 phone number to view your payment details.
//               </p>

//             </div>

//             {/* BOOKING LOOKUP */}

//             <div className="susa-payment-fields">

//               <label htmlFor="payment-booking-id">
//                 Booking ID
//               </label>

//               <input
//                 id="payment-booking-id"
//                 type="text"
//                 value={bookingId}
//                 onChange={(e) => setBookingId(e.target.value)}
//                 placeholder="Enter your Booking ID"
//               />

//               <label htmlFor="payment-phone">
//                 Registered Phone Number
//               </label>

//               <input
//                 id="payment-phone"
//                 type="tel"
//                 value={phone}
//                 maxLength={10}
//                 onChange={(e) =>
//                   setPhone(e.target.value.replace(/\D/g, ""))
//                 }
//                 placeholder="Enter 10-digit phone number"
//               />

//               <button
//                 type="button"
//                 className="susa-payment-continue"
//                 onClick={() => handleBookingLookup()}
//                 disabled={loading}
//               >
//                 <span>
//                   {loading ? "Checking Booking..." : "Find Booking"}
//                 </span>
//                 <FiSearch />
//               </button>

//             </div>

//             {/* ERROR */}

//             {error && (
//               <p className="susa-payment-note" role="alert">
//                 {error}
//               </p>
//             )}

//             {/* SUCCESS MESSAGE */}

//             {successMessage && (
//               <p className="susa-payment-note" role="status">
//                 {successMessage}
//               </p>
//             )}

//             {/* PAYMENT DETAILS */}

//             {paymentDetails && (
//               <div className="susa-online-payment-panel">

//                 <div className="susa-online-payment-title">
//                   <span>BOOKING STATUS</span>

//                   <strong>
//                     {paymentDetails.bookingStatus}
//                   </strong>
//                 </div>

//                 <div className="susa-summary-item">
//                   <div>
//                     <span>TOTAL BOOKING AMOUNT</span>
//                     <strong>
//                       {formatAmount(totalAmount)}
//                     </strong>
//                   </div>
//                 </div>

//                 <div className="susa-summary-item">
//                   <div>
//                     <span>ADVANCE PAYMENT (50%)</span>
//                     <strong>
//                       {formatAmount(advanceAmount)}
//                     </strong>
//                   </div>
//                 </div>

//                 <div className="susa-summary-item">
//                   <div>
//                     <span>BALANCE AMOUNT (50%)</span>
//                     <strong>
//                       {formatAmount(balanceAmount)}
//                     </strong>
//                   </div>
//                 </div>

//                 {/* PAYMENT STATUS */}

//                 <div className="susa-payment-security">
//                   <FiShield />

//                   <div>
//                     <strong>
//                       Payment Status
//                     </strong>

//                     <p>
//                       {paymentDetails.paymentStatus || "Unpaid"}
//                     </p>
//                   </div>
//                 </div>

//                 {/* ALREADY SUBMITTED */}

//                 {(
//                   referenceSubmitted ||
//                   paymentDetails.paymentStatus === "Pending Verification" ||
//                   paymentDetails.paymentStatus === "Advance Paid"
//                 ) ? (
//                   <div className="susa-payment-success-card">

//                     <div>
//                       <FiCheckCircle />

//                       <span>PAYMENT UPDATE</span>

//                       <strong>
//                         {referenceSubmitted
//                           ? "Pending Verification"
//                           : paymentDetails.paymentStatus}
//                       </strong>
//                     </div>

//                     <p>
//                       {paymentDetails.paymentStatus === "Advance Paid"
//                         ? "Your advance payment has been verified by the auditorium administration."
//                         : "Your transaction reference has been submitted. The administration will verify the payment with the bank."}
//                     </p>

//                   </div>
//                 ) : (
//                   <>
//                     {/* UPI OPTION */}

//                     <button
//                       type="button"
//                       className={`susa-payment-method ${
//                         paymentMethod === "upi" ? "active" : ""
//                       }`}
//                       onClick={() => {
//                         setPaymentMethod("upi");
//                         setOfflineSelected(false);
//                       }}
//                     >
//                       <div className="susa-payment-method-icon">
//                         <FiCreditCard />
//                       </div>

//                       <div className="susa-payment-method-content">
//                         <strong>Pay Advance Through UPI</strong>

//                         <p>
//                           Pay using Google Pay, PhonePe,
//                           Paytm or any UPI application.
//                         </p>

//                         <small>Indian Overseas Bank</small>
//                       </div>

//                       <span className="susa-payment-radio">
//                         {paymentMethod === "upi" && <span />}
//                       </span>
//                     </button>

//                     {/* UPI PAYMENT PANEL */}

//                     {paymentMethod === "upi" && (
//                       <div className="susa-online-payment-panel">

//                         <div className="susa-online-payment-title">
//                           <span>UPI PAYMENT DETAILS</span>
//                           <strong>Pay Your Advance</strong>
//                         </div>

//                         <div className="susa-payment-success-card">
//                           <div>
//                             <span>AMOUNT TO PAY</span>
//                             <strong>
//                               {formatAmount(advanceAmount)}
//                             </strong>
//                           </div>
//                         </div>

//                         <div className="susa-payment-fields">

//                           <label>UPI ID</label>

//                           <div>
//                             <strong>susmarriagehall@iob</strong>

//                             <button
//                               type="button"
//                               onClick={handleCopyUpi}
//                               aria-label="Copy UPI ID"
//                             >
//                               <FiCopy />
//                             </button>
//                           </div>

//                           <label>Account Name</label>

//                           <strong>
//                             S U S A THIRUMAL AUDITORIUM
//                           </strong>

//                           <label>Bank</label>

//                           <strong>Indian Overseas Bank</strong>

//                         </div>

//                         <a
//                           href={upiLink}
//                           className="susa-payment-continue"
//                         >
//                           <span>Open UPI Payment App</span>
//                           <FiArrowRight />
//                         </a>

//                         <p className="susa-payment-note">
//                           Check the displayed payee name and amount
//                           in your UPI app before confirming payment.
//                           Never share your UPI PIN or OTP.
//                         </p>

//                         {/* TRANSACTION REFERENCE */}

//                         <div className="susa-payment-fields">

//                           <label htmlFor="upi-transaction-id">
//                             UPI Transaction Reference / UTR
//                           </label>

//                           <input
//                             id="upi-transaction-id"
//                             type="text"
//                             value={transactionId}
//                             onChange={(e) =>
//                               setTransactionId(e.target.value)
//                             }
//                             placeholder="Enter transaction reference number"
//                           />

//                           <button
//                             type="button"
//                             className="susa-payment-continue"
//                             onClick={handleSubmitReference}
//                             disabled={submitting}
//                           >
//                             <span>
//                               {submitting
//                                 ? "Submitting..."
//                                 : "Submit Transaction Reference"}
//                             </span>

//                             <FiArrowRight />
//                           </button>

//                         </div>

//                         <p className="susa-payment-note">
//                           Submitting your reference does not mean
//                           payment is confirmed. The admin will
//                           verify it against the bank transaction.
//                         </p>

//                       </div>
//                     )}

//                     {/* OFFLINE PAYMENT */}

//                     <button
//                       type="button"
//                       className={`susa-payment-method ${
//                         paymentMethod === "offline" ? "active" : ""
//                       }`}
//                       onClick={() => {
//                         setPaymentMethod("offline");
//                         setOfflineSelected(true);
//                       }}
//                     >
//                       <div className="susa-payment-method-icon">
//                         <FiMapPin />
//                       </div>

//                       <div className="susa-payment-method-content">
//                         <strong>Visit & Pay Offline</strong>

//                         <p>
//                           Visit the SUSA office to complete
//                           your advance payment.
//                         </p>

//                         <small>Cash • UPI • Bank Transfer</small>
//                       </div>

//                       <span className="susa-payment-radio">
//                         {paymentMethod === "offline" && <span />}
//                       </span>
//                     </button>

//                     {offlineSelected && (
//                       <p className="susa-payment-note">
//                         Please contact the auditorium office
//                         to arrange your offline advance payment.
//                         Your payment will be confirmed only
//                         after the administration verifies it.
//                       </p>
//                     )}
//                   </>
//                 )}

//               </div>
//             )}

//             {/* SECURITY */}

//             <div className="susa-payment-security">
//               <FiShield />

//               <div>
//                 <strong>Secure Booking</strong>

//                 <p>
//                   Payment confirmation is handled by
//                   the SUSA administration.
//                 </p>
//               </div>
//             </div>

//           </div>

//         </div>

//       </section>

//     </main>
//   );
// }

// export default Payment;

import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";

import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiCreditCard,
  FiMapPin,
  FiPhone,
  FiShield,
  FiUser,
  FiSearch,
  FiCopy,
  FiSmartphone,
} from "react-icons/fi";

import {
  getPaymentDetails,
  submitPaymentReference,
} from "../../utils/susaBookingApi";

import "./Payment.css";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking || null;

  const searchParams = new URLSearchParams(location.search);
  const urlDate = searchParams.get("date");
  const urlBookingId = searchParams.get("bookingId") || "";

  const [bookingId, setBookingId] = useState(
    booking?.bookingId || urlBookingId
  );

  const [phone, setPhone] = useState(booking?.phone || "");
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [transactionId, setTransactionId] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [referenceSubmitted, setReferenceSubmitted] = useState(false);
  const [offlineSelected, setOfflineSelected] = useState(false);

  const eventDate =
    paymentDetails?.eventDate ||
    booking?.eventDate ||
    urlDate ||
    "";

  const formattedDate = useMemo(() => {
    if (!eventDate) return "Date not selected";

    const date = new Date(`${eventDate}T00:00:00`);

    if (Number.isNaN(date.getTime())) return eventDate;

    return date.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }, [eventDate]);

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    });
  };

  /* =========================================
     AUTOMATIC BOOKING LOOKUP
  ========================================= */

  useEffect(() => {
    if (booking?.bookingId && booking?.phone) {
      handleBookingLookup(booking.bookingId, booking.phone);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* =========================================
     BOOKING LOOKUP
  ========================================= */

  const handleBookingLookup = async (
    id = bookingId,
    mobile = phone
  ) => {
    if (!id.trim()) {
      setError("Please enter your Booking ID.");
      return;
    }

    if (!/^[0-9]{10}$/.test(mobile.trim())) {
      setError("Please enter your registered 10-digit phone number.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccessMessage("");
    setPaymentDetails(null);
    setReferenceSubmitted(false);
    setPaymentMethod("");
    setOfflineSelected(false);

    try {
      const result = await getPaymentDetails(
        id.trim(),
        mobile.trim()
      );

      setPaymentDetails(result);
      setBookingId(result.bookingId || id.trim());
      setPhone(mobile.trim());
    } catch (err) {
      setError(
        err.message ||
        "Unable to find your booking. Please check your Booking ID and phone number."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================
     PAYMENT AMOUNTS
  ========================================= */

  const advanceAmount = Number(
    paymentDetails?.advanceAmount || 0
  );

  const totalAmount = Number(
    paymentDetails?.totalAmount || 0
  );

  const balanceAmount = Number(
    paymentDetails?.balanceAmount || 0
  );

  /* =========================================
     DYNAMIC UPI PAYMENT LINK AND QR DATA
  ========================================= */

  const upiLink = useMemo(() => {
    if (!paymentDetails || advanceAmount <= 0) {
      return "";
    }

    const params = new URLSearchParams({
      pa: "susmarriagehall@iob",
      pn: "S U S A THIRUMAL AUDITORIUM",
      am: advanceAmount.toFixed(2),
      cu: "INR",
      tn: `SUSA Booking ${paymentDetails.bookingId}`,
    });

    return `upi://pay?${params.toString()}`;
  }, [paymentDetails, advanceAmount]);

  /* =========================================
     COPY UPI ID
  ========================================= */

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(
        "susmarriagehall@iob"
      );

      setSuccessMessage("UPI ID copied successfully.");
      setError("");
    } catch {
      setError("Unable to copy UPI ID. Please copy it manually.");
    }
  };

  /* =========================================
     SUBMIT TRANSACTION REFERENCE
  ========================================= */

  const handleSubmitReference = async () => {
    if (!transactionId.trim()) {
      setError("Please enter your UPI transaction reference number.");
      return;
    }

    if (transactionId.trim().length < 6) {
      setError("Please enter a valid transaction reference number.");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      await submitPaymentReference(
        paymentDetails.bookingId,
        phone.trim(),
        transactionId.trim()
      );

      setReferenceSubmitted(true);

      setSuccessMessage(
        "Your transaction reference has been submitted. Payment is pending admin verification."
      );
    } catch (err) {
      setError(
        err.message ||
        "Unable to submit your transaction reference. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  /* =========================================
     BACK BUTTON
  ========================================= */

  const handleBack = () => {
    if (booking) {
      navigate("/booking", {
        state: { booking },
      });
      return;
    }

    navigate(
      eventDate
        ? `/booking?date=${encodeURIComponent(eventDate)}`
        : "/booking"
    );
  };

  /* =========================================
     MAIN PAGE
  ========================================= */

  return (
    <main className="susa-payment-page">

      <section className="susa-payment-hero">
        <div className="susa-payment-hero-content">
          <span>SUSA THIRUMAL AUDITORIUM</span>

          <h1>
            Complete Your
            <strong>Booking</strong>
          </h1>

          <p>
            Check your booking details and complete
            your advance payment.
          </p>
        </div>
      </section>

      <section className="susa-payment-section">
        <div className="susa-payment-container">

          {/* LEFT SIDE */}

          <div className="susa-payment-details">

            <span className="susa-payment-label">
              BOOKING PAYMENT
            </span>

            <h2>
              Your Booking
              <strong>Details</strong>
            </h2>

            <div className="susa-payment-summary">

              <div className="susa-summary-item">
                <div className="susa-summary-icon">
                  <FiCalendar />
                </div>

                <div>
                  <span>EVENT DATE</span>
                  <strong>{formattedDate}</strong>
                </div>
              </div>

              <div className="susa-summary-item">
                <div className="susa-summary-icon">
                  <FiUser />
                </div>

                <div>
                  <span>CUSTOMER</span>
                  <strong>
                    {paymentDetails?.customerName ||
                      booking?.customerName ||
                      "Guest"}
                  </strong>
                </div>
              </div>

              <div className="susa-summary-item">
                <div className="susa-summary-icon">
                  <FiCalendar />
                </div>

                <div>
                  <span>EVENT TYPE</span>
                  <strong>
                    {paymentDetails?.eventType ||
                      booking?.eventType ||
                      "Event Booking"}
                  </strong>
                </div>
              </div>

              {(paymentDetails?.bookingId || booking?.bookingId) && (
                <div className="susa-summary-item">
                  <div className="susa-summary-icon">
                    <FiCheckCircle />
                  </div>

                  <div>
                    <span>BOOKING ID</span>
                    <strong>
                      {paymentDetails?.bookingId ||
                        booking?.bookingId}
                    </strong>
                  </div>
                </div>
              )}

            </div>

            <div className="susa-payment-contact">
              <span>BOOKING CONTACT</span>

              <div>
                <FiPhone />
                <strong>
                  {paymentDetails?.phone ||
                    booking?.phone ||
                    phone ||
                    "Phone number"}
                </strong>
              </div>

              {booking?.email && (
                <div>
                  <FiCreditCard />
                  <strong>{booking.email}</strong>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleBack}
              className="susa-payment-back"
            >
              <FiArrowLeft />
              <span>Back to Booking Details</span>
            </button>

          </div>

          {/* RIGHT SIDE */}

          <div className="susa-payment-card">

            <div className="susa-payment-card-heading">
              <span>PAYMENT PORTAL</span>

              <h3>Find Your Booking</h3>

              <p>
                Enter your Booking ID and registered
                phone number to view your payment details.
              </p>
            </div>

            {/* BOOKING LOOKUP */}

            <div className="susa-payment-fields">

              <label htmlFor="payment-booking-id">
                Booking ID
              </label>

              <input
                id="payment-booking-id"
                type="text"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                placeholder="Enter your Booking ID"
              />

              <label htmlFor="payment-phone">
                Registered Phone Number
              </label>

              <input
                id="payment-phone"
                type="tel"
                value={phone}
                maxLength={10}
                onChange={(e) =>
                  setPhone(e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter 10-digit phone number"
              />

              <button
                type="button"
                className="susa-payment-continue"
                onClick={() => handleBookingLookup()}
                disabled={loading}
              >
                <span>
                  {loading ? "Checking Booking..." : "Find Booking"}
                </span>
                <FiSearch />
              </button>

            </div>

            {error && (
              <p className="susa-payment-note" role="alert">
                {error}
              </p>
            )}

            {successMessage && (
              <p className="susa-payment-note" role="status">
                {successMessage}
              </p>
            )}

            {/* PAYMENT DETAILS */}

            {paymentDetails && (
              <div className="susa-online-payment-panel">

                <div className="susa-online-payment-title">
                  <span>BOOKING STATUS</span>
                  <strong>{paymentDetails.bookingStatus}</strong>
                </div>

                <div className="susa-summary-item">
                  <div>
                    <span>TOTAL BOOKING AMOUNT</span>
                    <strong>{formatAmount(totalAmount)}</strong>
                  </div>
                </div>

                <div className="susa-summary-item">
                  <div>
                    <span>ADVANCE PAYMENT (50%)</span>
                    <strong>{formatAmount(advanceAmount)}</strong>
                  </div>
                </div>

                <div className="susa-summary-item">
                  <div>
                    <span>BALANCE AMOUNT (50%)</span>
                    <strong>{formatAmount(balanceAmount)}</strong>
                  </div>
                </div>

                <div className="susa-payment-security">
                  <FiShield />

                  <div>
                    <strong>Payment Status</strong>
                    <p>{paymentDetails.paymentStatus || "Unpaid"}</p>
                  </div>
                </div>

                {/* ALREADY SUBMITTED */}

                {(
                  referenceSubmitted ||
                  paymentDetails.paymentStatus === "Pending Verification" ||
                  paymentDetails.paymentStatus === "Advance Paid"
                ) ? (
                  <div className="susa-payment-success-card">

                    <div>
                      <FiCheckCircle />
                      <span>PAYMENT UPDATE</span>

                      <strong>
                        {referenceSubmitted
                          ? "Pending Verification"
                          : paymentDetails.paymentStatus}
                      </strong>
                    </div>

                    <p>
                      {paymentDetails.paymentStatus === "Advance Paid"
                        ? "Your advance payment has been verified by the auditorium administration."
                        : "Your transaction reference has been submitted. The administration will verify the payment with the bank."}
                    </p>

                  </div>
                ) : (
                  <>

                    {/* UPI OPTION */}

                    <button
                      type="button"
                      className={`susa-payment-method ${paymentMethod === "upi" ? "active" : ""
                        }`}
                      onClick={() => {
                        setPaymentMethod("upi");
                        setOfflineSelected(false);
                      }}
                    >
                      <div className="susa-payment-method-icon">
                        <FiCreditCard />
                      </div>

                      <div className="susa-payment-method-content">
                        <strong>Pay Advance Through UPI</strong>

                        <p>
                          Scan the QR code or pay using
                          Google Pay, PhonePe, Paytm or another UPI app.
                        </p>

                        <small>Indian Overseas Bank</small>
                      </div>

                      <span className="susa-payment-radio">
                        {paymentMethod === "upi" && <span />}
                      </span>
                    </button>

                    {/* DYNAMIC UPI QR CODE */}

                    {paymentMethod === "upi" && (
                      <div className="susa-online-payment-panel">

                        <div className="susa-online-payment-title">
                          <span>UPI PAYMENT</span>
                          <strong>Scan & Pay</strong>
                        </div>

                        <div className="susa-payment-success-card">
                          <div>
                            <span>AMOUNT TO PAY</span>
                            <strong>
                              {formatAmount(advanceAmount)}
                            </strong>
                          </div>
                        </div>

                        <div
                          style={{
                            background: "#ffffff",
                            padding: "22px",
                            borderRadius: "14px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "14px",
                            margin: "20px auto",
                            maxWidth: "290px",
                            border: "1px solid #e5e5e5",
                          }}
                        >
                          {upiLink && (
                            <QRCodeSVG
                              value={upiLink}
                              size={220}
                              level="M"
                              includeMargin={true}
                              bgColor="#ffffff"
                              fgColor="#000000"
                            />
                          )}

                          <strong
                            style={{
                              color: "#172033",
                              textAlign: "center",
                            }}
                          >
                            Scan using any UPI app
                          </strong>

                          <span
                            style={{
                              color: "#666666",
                              fontSize: "12px",
                              textAlign: "center",
                            }}
                          >
                            PhonePe · Google Pay · Paytm · BHIM
                          </span>
                        </div>

                        <p className="susa-payment-note">
                          Open your UPI application on another
                          mobile device and scan this QR code.
                        </p>

                        {/* UPI DETAILS */}

                        <div className="susa-payment-fields">

                          <label>UPI ID</label>

                          <div>
                            <strong>susmarriagehall@iob</strong>

                            <button
                              type="button"
                              onClick={handleCopyUpi}
                              aria-label="Copy UPI ID"
                            >
                              <FiCopy />
                            </button>
                          </div>

                          <label>Account Name</label>

                          <strong>
                            S U S A THIRUMAL AUDITORIUM
                          </strong>

                          <label>Bank</label>

                          <strong>Indian Overseas Bank</strong>

                        </div>

                        {/* MOBILE UPI APP OPTION */}

                        <a
                          href={upiLink}
                          className="susa-payment-continue"
                        >
                          <FiSmartphone />
                          <span>Open UPI Payment App</span>
                          <FiArrowRight />
                        </a>

                        <p className="susa-payment-note">
                          If you are viewing this page on the same
                          phone you use for UPI, tap Open UPI Payment
                          App instead of scanning the QR code.
                        </p>

                        <p className="susa-payment-note">
                          Before paying, verify the payee name and
                          amount in your UPI app. Never share your
                          UPI PIN or OTP.
                        </p>

                        {/* TRANSACTION REFERENCE */}

                        <div className="susa-payment-fields">

                          <label htmlFor="upi-transaction-id">
                            UPI Transaction Reference / UTR
                          </label>

                          <input
                            id="upi-transaction-id"
                            type="text"
                            value={transactionId}
                            onChange={(e) =>
                              setTransactionId(e.target.value)
                            }
                            placeholder="Enter transaction reference number"
                          />

                          <button
                            type="button"
                            className="susa-payment-continue"
                            onClick={handleSubmitReference}
                            disabled={submitting}
                          >
                            <span>
                              {submitting
                                ? "Submitting..."
                                : "Submit Transaction Reference"}
                            </span>

                            <FiArrowRight />
                          </button>

                        </div>

                        <p className="susa-payment-note">
                          Your payment is not confirmed just by
                          submitting the reference. The admin will
                          verify it against the bank transaction.
                        </p>

                      </div>
                    )}

                    {/* OFFLINE PAYMENT */}

                    <button
                      type="button"
                      className={`susa-payment-method ${paymentMethod === "offline" ? "active" : ""
                        }`}
                      onClick={() => {
                        setPaymentMethod("offline");
                        setOfflineSelected(true);
                      }}
                    >
                      <div className="susa-payment-method-icon">
                        <FiMapPin />
                      </div>

                      <div className="susa-payment-method-content">
                        <strong>Visit & Pay Offline</strong>

                        <p>
                          Visit the SUSA office to complete
                          your advance payment.
                        </p>

                        <small>Cash • UPI • Bank Transfer</small>
                      </div>

                      <span className="susa-payment-radio">
                        {paymentMethod === "offline" && <span />}
                      </span>
                    </button>


                    {offlineSelected && (
                      <div className="susa-payment-success-card susa-offline-confirmation-card">

                        {/* HEADER */}
                        <div className="susa-offline-header">
                          <div className="susa-offline-check-icon">
                            <FiCheckCircle />
                          </div>

                          <span>PAYMENT OPTION SELECTED</span>

                          <strong>Offline Payment Selected</strong>

                          <small>Your offline payment option has been confirmed.</small>
                        </div>

                        {/* ADVANCE AMOUNT */}
                        <div className="susa-offline-amount">
                          <strong>{formatAmount(advanceAmount)}</strong>
                          <span>ADVANCE PAYMENT AMOUNT</span>
                        </div>

                        {/* NEXT STEPS */}
                        <div className="susa-offline-info">
                          <span className="susa-offline-section-label">
                            NEXT STEPS
                          </span>

                          <h4>Visit SUSA Auditorium Office</h4>

                          <p>
                            Pay your advance amount using Cash, UPI or Bank Transfer.
                          </p>
                        </div>

                        {/* VERIFICATION */}
                        <div className="susa-offline-info">
                          <span className="susa-offline-section-label">
                            PAYMENT VERIFICATION
                          </span>

                          <p>
                            Your booking payment will be confirmed only after
                            the auditorium administration receives and verifies
                            your payment.
                          </p>
                        </div>

                        {/* BOOKING ID */}
                        <div className="susa-offline-booking-id">
                          <span>BOOKING ID</span>

                          <strong>
                            {paymentDetails?.bookingId}
                          </strong>
                        </div>
                        <div className="susa-offline-actions">
                          <button
                            type="button"
                            className="susa-offline-home-btn"
                            onClick={() => navigate("/")}
                          >
                            <FiArrowLeft />
                            Go Back to Home
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                )}

              </div>
            )}

            {/* SECURITY */}

            <div className="susa-payment-security">
              <FiShield />

              <div>
                <strong>Secure Booking</strong>

                <p>
                  Payment confirmation is handled by
                  the SUSA administration.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default Payment;
