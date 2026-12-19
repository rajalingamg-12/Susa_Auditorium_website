// // =====================================================
// // SUSA THIRUMAL AUDITORIUM
// // GOOGLE SHEETS API CONNECTION
// // =====================================================

// const SUSA_API_URL =
//   "https://script.google.com/macros/s/AKfycbz6RdD6kYfKtdJh0wU817nd3667M0eocMun18NtO4nCJ55Oi4eNrZS4T64AhYDg56EX/exec";

// // =====================================================
// // COMMON POST API
// // =====================================================

// const postSusaData = async (data) => {
//   const response = await fetch(SUSA_API_URL, {
//     method: "POST",
//     headers: {
//       "Content-Type": "text/plain;charset=utf-8",
//     },
//     body: JSON.stringify(data),
//   });

//   if (!response.ok) {
//     throw new Error("SUSA API request failed");
//   }

//   const result = await response.json();

//   if (!result.success) {
//     throw new Error(result.message || "SUSA API returned an error");
//   }

//   return result;
// };

// // =====================================================
// // GET AVAILABILITY
// // =====================================================

// export const getAvailability = async () => {
//   try {
//     const response = await fetch(
//       `${SUSA_API_URL}?action=availability`
//     );

//     if (!response.ok) {
//       throw new Error("Failed to fetch availability");
//     }

//     const data = await response.json();

//     if (!data.success) {
//       throw new Error(
//         data.message || "Availability API returned an error"
//       );
//     }

//     return data;
//   } catch (error) {
//     console.error("SUSA Availability Error:", error);
//     throw error;
//   }
// };

// // =====================================================
// // SUBMIT BOOKING
// // =====================================================

// export const submitBooking = async (bookingData) => {
//   try {
//     return await postSusaData({
//       ...bookingData,
//       action: "submitBooking",
//     });
//   } catch (error) {
//     console.error("SUSA Booking Error:", error);
//     throw error;
//   }
// };

// // =====================================================
// // ADMIN: SET BOOKING AMOUNT
// // =====================================================

// export const setBookingAmount = async (
//   bookingId,
//   amount,
//   adminKey
// ) => {
//   try {
//     return await postSusaData({
//       action: "setBookingAmount",
//       bookingId,
//       amount,
//       adminKey,
//     });
//   } catch (error) {
//     console.error("SUSA Set Amount Error:", error);
//     throw error;
//   }
// };

// // =====================================================
// // CUSTOMER: SUBMIT UPI TRANSACTION REFERENCE
// // =====================================================

// export const submitPaymentReference = async (
//   bookingId,
//   transactionId
// ) => {
//   try {
//     return await postSusaData({
//       action: "submitPaymentReference",
//       bookingId,
//       transactionId,
//     });
//   } catch (error) {
//     console.error("SUSA Payment Reference Error:", error);
//     throw error;
//   }
// };

// // =====================================================
// // ADMIN: VERIFY UPI PAYMENT
// // =====================================================

// export const verifyPayment = async (
//   bookingId,
//   transactionId,
//   adminKey
// ) => {
//   try {
//     return await postSusaData({
//       action: "verifyPayment",
//       bookingId,
//       transactionId,
//       adminKey,
//     });
//   } catch (error) {
//     console.error("SUSA Payment Verification Error:", error);
//     throw error;
//   }
// };

// =====================================================
// SUSA THIRUMAL AUDITORIUM
// GOOGLE SHEETS API CONNECTION
// =====================================================

const SUSA_API_URL =
  "https://script.google.com/macros/s/AKfycbz6RdD6kYfKtdJh0wU817nd3667M0eocMun18NtO4nCJ55Oi4eNrZS4T64AhYDg56EX/exec";

// =====================================================
// COMMON POST API
// =====================================================

const postSusaData = async (data) => {
  const response = await fetch(SUSA_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("SUSA API request failed");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(
      result.message || "SUSA API returned an error"
    );
  }

  return result;
};

// =====================================================
// GET AVAILABILITY
// =====================================================

export const getAvailability = async () => {
  try {
    const response = await fetch(
      `${SUSA_API_URL}?action=availability`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch availability");
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(
        data.message || "Availability API returned an error"
      );
    }

    return data;
  } catch (error) {
    console.error("SUSA Availability Error:", error);
    throw error;
  }
};

// =====================================================
// CUSTOMER: SUBMIT BOOKING
// =====================================================

export const submitBooking = async (bookingData) => {
  try {
    return await postSusaData({
      ...bookingData,
      action: "submitBooking",
    });
  } catch (error) {
    console.error("SUSA Booking Error:", error);
    throw error;
  }
};

// =====================================================
// ADMIN: SET BOOKING AMOUNT
// =====================================================

export const setBookingAmount = async (
  bookingId,
  amount,
  adminKey
) => {
  try {
    return await postSusaData({
      action: "setBookingAmount",
      bookingId,
      amount,
      adminKey,
    });
  } catch (error) {
    console.error("SUSA Set Amount Error:", error);
    throw error;
  }
};

// =====================================================
// CUSTOMER: GET PAYMENT DETAILS
// =====================================================

export const getPaymentDetails = async (
  bookingId,
  phone
) => {
  try {
    return await postSusaData({
      action: "getPaymentDetails",
      bookingId,
      phone,
    });
  } catch (error) {
    console.error("SUSA Get Payment Details Error:", error);
    throw error;
  }
};

// =====================================================
// CUSTOMER: SUBMIT UPI TRANSACTION REFERENCE
// =====================================================

export const submitPaymentReference = async (
  bookingId,
  phone,
  transactionId
) => {
  try {
    return await postSusaData({
      action: "submitPaymentReference",
      bookingId,
      phone,
      transactionId,
    });
  } catch (error) {
    console.error("SUSA Payment Reference Error:", error);
    throw error;
  }
};

// =====================================================
// ADMIN: VERIFY UPI PAYMENT
// =====================================================

export const verifyPayment = async (
  bookingId,
  transactionId,
  adminKey
) => {
  try {
    return await postSusaData({
      action: "verifyPayment",
      bookingId,
      transactionId,
      adminKey,
    });
  } catch (error) {
    console.error("SUSA Payment Verification Error:", error);
    throw error;
  }
};
