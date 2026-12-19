import React, {
    useState,
    useEffect,
    useMemo,
    useCallback,
} from "react";

import {
    FiRefreshCw,
    FiLogOut,
    FiSearch,
    FiCheck,
    FiX,
    FiCalendar,
    FiUsers,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiLock,
    FiUnlock,
    FiAlertCircle,
    FiMessageCircle,
} from "react-icons/fi";

import { useNavigate } from "react-router-dom";
import "./Admin.css";

// =====================================================
// SUSA GOOGLE APPS SCRIPT API
// =====================================================

const API_URL =
    "https://script.google.com/macros/s/AKfycbz6RdD6kYfKtdJh0wU817nd3667M0eocMun18NtO4nCJ55Oi4eNrZS4T64AhYDg56EX/exec";

// =====================================================
// HELPER FUNCTIONS
// =====================================================

const getValue = (booking, ...keys) => {
    for (const key of keys) {
        if (
            booking[key] !== undefined &&
            booking[key] !== null
        ) {
            return booking[key];
        }
    }

    return "";
};

const formatAmount = (amount) => {
    const value = Number(amount);

    if (!Number.isFinite(value)) return "0";

    return value.toLocaleString("en-IN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
};

// =====================================================
// ADMIN COMPONENT
// =====================================================

const Admin = ({ adminKey, onLogout }) => {
    const navigate = useNavigate();

    // =================================================
    // STATES
    // =================================================

    const [bookings, setBookings] = useState([]);
    const [blockedDates, setBlockedDates] = useState([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [updatingId, setUpdatingId] = useState("");

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [blockDateValue, setBlockDateValue] = useState("");
    const [blockRemarks, setBlockRemarks] = useState("");

    const [amountInputs, setAmountInputs] = useState({});

    // =================================================
    // API REQUEST
    // =================================================

    const postRequest = async (payload) => {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify({
                ...payload,
                adminKey,
            }),
        });

        if (!response.ok) {
            throw new Error("Unable to connect to SUSA API.");
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(
                result.message || "Request failed."
            );
        }

        return result;
    };

    // =================================================
    // LOAD DASHBOARD
    // =================================================

    const loadDashboard = async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        setError("");

        try {
            const bookingResult = await postRequest({
                action: "adminBookings",
            });

            const bookingList =
                bookingResult.bookings ||
                bookingResult.data ||
                [];

            setBookings(bookingList);

            const availabilityResponse = await fetch(
                `${API_URL}?action=availability`
            );

            if (!availabilityResponse.ok) {
                throw new Error(
                    "Unable to load auditorium availability."
                );
            }

            const availabilityResult =
                await availabilityResponse.json();

            if (availabilityResult.success) {
                setBlockedDates(
                    availabilityResult.blockedDates || []
                );
            }

        } catch (err) {
            setError(
                err.message || "Unable to load dashboard."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    // =================================================
    // INITIAL DASHBOARD LOAD
    // =================================================

    useEffect(() => {
        loadDashboard();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // =================================================
    // BOOKING DATA HELPERS
    // =================================================

    const getBookingId = useCallback(
        (booking) =>
            getValue(
                booking,
                "bookingId",
                "Booking ID",
                "bookingID"
            ),
        []
    );

    const getEventDate = useCallback(
        (booking) =>
            getValue(booking, "eventDate", "Event Date"),
        []
    );

    const getCustomerName = useCallback(
        (booking) =>
            getValue(booking, "customerName", "Customer Name"),
        []
    );

    const getPhone = useCallback(
        (booking) =>
            getValue(booking, "phone", "Phone"),
        []
    );

    const getEmail = useCallback(
        (booking) =>
            getValue(booking, "email", "Email"),
        []
    );

    const getEventType = useCallback(
        (booking) =>
            getValue(booking, "eventType", "Event Type"),
        []
    );

    const getGuestCount = useCallback(
        (booking) =>
            getValue(booking, "guestCount", "Guest Count"),
        []
    );

    const getRequirements = useCallback(
        (booking) =>
            getValue(booking, "requirements", "Requirements"),
        []
    );

    const getStatus = useCallback(
        (booking) =>
            getValue(
                booking,
                "bookingStatus",
                "Booking Status",
                "status"
            ),
        []
    );

    const getAmount = useCallback(
        (booking) =>
            getValue(booking, "amount", "Amount"),
        []
    );

    const getPaymentStatus = useCallback(
        (booking) =>
            getValue(
                booking,
                "paymentStatus",
                "Payment Status"
            ),
        []
    );

    const getTransactionId = useCallback(
        (booking) =>
            getValue(
                booking,
                "transactionId",
                "Transaction ID"
            ),
        []
    );

    // =================================================
    // DASHBOARD STATISTICS
    // =================================================

    const pendingCount = bookings.filter(
        (booking) =>
            String(getStatus(booking)).toLowerCase() === "pending"
    ).length;

    const approvedCount = bookings.filter(
        (booking) =>
            String(getStatus(booking)).toLowerCase() === "approved"
    ).length;

    const rejectedCount = bookings.filter(
        (booking) =>
            String(getStatus(booking)).toLowerCase() === "rejected"
    ).length;

    // =================================================
    // SEARCH AND FILTER
    // =================================================

    const filteredBookings = useMemo(() => {
        const searchText = search.trim().toLowerCase();

        return bookings.filter((booking) => {
            const status = String(
                getStatus(booking)
            ).toLowerCase();

            const matchesFilter =
                filter === "All" ||
                status === filter.toLowerCase();

            const matchesSearch =
                !searchText ||
                String(getBookingId(booking))
                    .toLowerCase()
                    .includes(searchText) ||
                String(getCustomerName(booking))
                    .toLowerCase()
                    .includes(searchText) ||
                String(getPhone(booking))
                    .toLowerCase()
                    .includes(searchText) ||
                String(getEmail(booking))
                    .toLowerCase()
                    .includes(searchText);

            return matchesFilter && matchesSearch;
        });
    }, [
        bookings,
        search,
        filter,
        getBookingId,
        getCustomerName,
        getEmail,
        getPhone,
        getStatus,
    ]);

    // =================================================
    // APPROVE / REJECT BOOKING
    // =================================================

    const handleStatusUpdate = async (bookingId, status) => {
        const confirmed = window.confirm(
            `Are you sure you want to ${status.toLowerCase()} this booking?`
        );

        if (!confirmed) return;

        setUpdatingId(bookingId);
        setError("");
        setMessage("");

        try {
            await postRequest({
                action: "updateBookingStatus",
                bookingId,
                status,
            });

            setMessage(
                `Booking ${status.toLowerCase()} successfully.`
            );

            await loadDashboard(true);

        } catch (err) {
            setError(
                err.message || "Unable to update booking."
            );
        } finally {
            setUpdatingId("");
        }
    };

    // =================================================
    // SET BOOKING AMOUNT
    // =================================================

    const handleSetBookingAmount = async (bookingId) => {
        const amount = Number(amountInputs[bookingId]);

        if (!Number.isFinite(amount) || amount <= 0) {
            setError("Please enter a valid booking amount.");
            return;
        }

        if (Math.round(amount * 100) !== amount * 100) {
            setError(
                "Amount can have a maximum of two decimal places."
            );
            return;
        }

        const confirmed = window.confirm(
            `Set total booking amount to ₹${formatAmount(amount)}?`
        );

        if (!confirmed) return;

        setUpdatingId(bookingId);
        setError("");
        setMessage("");

        try {
            const result = await postRequest({
                action: "setBookingAmount",
                bookingId,
                amount,
            });

            const totalAmount =
                Number(result.totalAmount) || amount;

            const advanceAmount =
                Number(result.advanceAmount) ||
                totalAmount * 0.5;

            setMessage(
                `Booking amount saved. Advance: ₹${formatAmount(advanceAmount)}.`
            );

            await loadDashboard(true);

        } catch (err) {
            setError(
                err.message || "Unable to save booking amount."
            );
        } finally {
            setUpdatingId("");
        }
    };

    // =================================================
    // SEND PAYMENT LINK THROUGH WHATSAPP
    // =================================================

    const handleWhatsAppPaymentLink = (booking) => {
        const bookingId = getBookingId(booking);
        const customerName = getCustomerName(booking);

        const phone = String(getPhone(booking))
            .replace(/\D/g, "");

        const amount = Number(getAmount(booking));

        const status = String(getStatus(booking))
            .toLowerCase();

        if (status !== "approved") {
            setError(
                "Only approved bookings can receive payment links."
            );
            return;
        }

        if (!bookingId || !phone || phone.length < 10) {
            setError(
                "Valid Booking ID and customer phone number are required."
            );
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            setError(
                "Please save the total booking amount first."
            );
            return;
        }

        // Indian mobile number
        const whatsappNumber =
            phone.length === 10
                ? `91${phone}`
                : phone;

        // Payment page link with Booking ID
        const paymentUrl =
            `${window.location.origin}/payment?bookingId=${encodeURIComponent(bookingId)}`;

        // const WEBSITE_URL = "https://YOUR-WEBSITE-DOMAIN.com";

        // const paymentLink = `${WEBSITE_URL}/payment?bookingId=${booking.bookingId}`;

        const advanceAmount = amount * 0.5;

        const message = `Hello ${customerName},

Good news! Your booking at SUSA THIRUMAL AUDITORIUM has been approved.

Booking ID: ${bookingId}
Total Booking Amount: ₹${formatAmount(amount)}
Advance Payment (50%): ₹${formatAmount(advanceAmount)}

Please click the link below to complete your advance payment:

${paymentUrl}

Enter your registered phone number to view your payment details.

Thank you for choosing SUSA THIRUMAL AUDITORIUM.`;

        const whatsappUrl =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        setError("");
        setMessage(
            "WhatsApp is opening with the customer's payment message."
        );

        window.open(
            whatsappUrl,
            "_blank",
            "noopener,noreferrer"
        );
    };

    // =================================================
    // BLOCK DATE
    // =================================================

    const handleBlockDate = async (e) => {
        e.preventDefault();

        if (!blockDateValue) {
            setError("Please select a date to block.");
            return;
        }

        setError("");
        setMessage("");

        try {
            await postRequest({
                action: "blockDate",
                eventDate: blockDateValue,
                remarks: blockRemarks.trim(),
            });

            setMessage("Date blocked successfully.");

            setBlockDateValue("");
            setBlockRemarks("");

            await loadDashboard(true);

        } catch (err) {
            setError(
                err.message || "Unable to block date."
            );
        }
    };

    // =================================================
    // UNBLOCK DATE
    // =================================================

    const handleUnblockDate = async (date) => {
        const confirmed = window.confirm(
            `Unblock ${date}?`
        );

        if (!confirmed) return;

        setError("");
        setMessage("");

        try {
            await postRequest({
                action: "unblockDate",
                eventDate: date,
            });

            setMessage("Date unblocked successfully.");

            await loadDashboard(true);

        } catch (err) {
            setError(
                err.message || "Unable to unblock date."
            );
        }
    };

    // =================================================
    // FORMAT DATE
    // =================================================

    const formatDate = (dateValue) => {
        if (!dateValue) return "-";

        const dateString = String(dateValue).split("T")[0];

        const parts = dateString.split("-");

        if (parts.length === 3) {
            const [year, month, day] = parts;

            if (
                year.length === 4 &&
                month.length === 2 &&
                day.length === 2
            ) {
                return `${day}-${month}-${year}`;
            }
        }

        return dateValue;
    };

    // =================================================
    // NORMALIZE BLOCKED DATE
    // =================================================

    const normalizeBlockedDate = (item) => {
        if (typeof item === "string") {
            return item;
        }

        return (
            item.eventDate ||
            item.date ||
            item["Event Date"] ||
            ""
        );
    };

    // =================================================
    // RENDER
    // =================================================

    return (
        <div className="admin-dashboard">

            {/* HEADER */}

            <header className="admin-header">

                <div className="admin-header-brand">

                    <div className="admin-brand-icon">
                        <FiLock />
                    </div>

                    <div>
                        <span className="admin-brand-label">
                            SUSA THIRUMAL AUDITORIUM
                        </span>

                        <h1>Booking Management</h1>
                    </div>

                </div>

                <div className="admin-header-actions">

                    <button
                        type="button"
                        className="admin-refresh-btn"
                        onClick={() => loadDashboard(true)}
                        disabled={refreshing}
                    >
                        <FiRefreshCw
                            className={refreshing ? "admin-spin" : ""}
                        />

                        {refreshing ? "Refreshing..." : "Refresh"}
                    </button>

                    <button
                        type="button"
                        className="admin-logout-btn"
                        onClick={() => {
                            onLogout();
                            navigate("/");
                        }}
                    >
                        <FiLogOut />
                        Logout
                    </button>

                </div>

            </header>

            {/* MAIN */}

            <main className="admin-main">

                <div className="admin-welcome">

                    <div>
                        <span className="admin-welcome-eyebrow">
                            ADMIN PANEL
                        </span>

                        <h2>Dashboard Overview</h2>

                        <p>
                            Manage bookings, customers and
                            auditorium availability.
                        </p>
                    </div>

                </div>

                {/* ALERTS */}

                {error && (
                    <div className="admin-alert admin-alert-error">
                        <FiAlertCircle />
                        {error}
                    </div>
                )}

                {message && (
                    <div className="admin-alert admin-alert-success">
                        <FiCheckCircle />
                        {message}
                    </div>
                )}

                {/* STATISTICS */}

                <section className="admin-stats">

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">
                            <FiUsers />
                        </div>

                        <div>
                            <span>Total Bookings</span>
                            <h3>{bookings.length}</h3>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon pending">
                            <FiClock />
                        </div>

                        <div>
                            <span>Pending</span>
                            <h3>{pendingCount}</h3>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon approved">
                            <FiCheckCircle />
                        </div>

                        <div>
                            <span>Approved</span>
                            <h3>{approvedCount}</h3>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon rejected">
                            <FiXCircle />
                        </div>

                        <div>
                            <span>Rejected</span>
                            <h3>{rejectedCount}</h3>
                        </div>
                    </div>

                </section>

                {/* BOOKINGS */}

                <section className="admin-bookings-section">

                    <div className="admin-section-heading">
                        <div>
                            <h2>Bookings</h2>
                            <p>
                                Review and manage customer requests.
                            </p>
                        </div>
                    </div>

                    {/* SEARCH AND FILTER */}

                    <div className="admin-booking-tools">

                        <div className="admin-search-box">
                            <FiSearch />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                                placeholder="Search name, phone or booking ID..."
                            />
                        </div>

                        <div className="admin-filter-buttons">

                            {[
                                "All",
                                "Pending",
                                "Approved",
                                "Rejected",
                            ].map((item) => (
                                <button
                                    type="button"
                                    key={item}
                                    className={
                                        filter === item
                                            ? "admin-filter active"
                                            : "admin-filter"
                                    }
                                    onClick={() => setFilter(item)}
                                >
                                    {item}
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* BOOKING LIST */}

                    {loading ? (

                        <div className="admin-loading">
                            <FiRefreshCw className="admin-spin" />
                            <p>Loading booking records...</p>
                        </div>

                    ) : filteredBookings.length === 0 ? (

                        <div className="admin-empty">
                            <FiCalendar />
                            <h3>No bookings found</h3>
                            <p>
                                No records match your search
                                or selected filter.
                            </p>
                        </div>

                    ) : (

                        <div className="admin-booking-list">

                            {filteredBookings.map((booking, index) => {

                                const bookingId =
                                    getBookingId(booking);

                                const status = String(
                                    getStatus(booking) || "Pending"
                                );

                                const amount = Number(
                                    getAmount(booking)
                                );

                                const hasAmount =
                                    Number.isFinite(amount) &&
                                    amount > 0;

                                const paymentStatus = String(
                                    getPaymentStatus(booking) || "Unpaid"
                                );

                                const paymentLocked = [
                                    "pending verification",
                                    "advance paid",
                                ].includes(paymentStatus.toLowerCase());

                                const advanceAmount =
                                    hasAmount ? amount * 0.5 : 0;

                                const balanceAmount =
                                    hasAmount
                                        ? amount - advanceAmount
                                        : 0;

                                return (

                                    <article
                                        className="admin-booking-card"
                                        key={bookingId || index}
                                    >

                                        {/* BOOKING HEADER */}

                                        <div className="admin-booking-card-top">

                                            <div>

                                                <span className="admin-booking-id">
                                                    {bookingId || "Booking"}
                                                </span>

                                                <h3>
                                                    {getCustomerName(booking) ||
                                                        "Customer"}
                                                </h3>

                                                <span
                                                    className={`admin-status ${status.toLowerCase()}`}
                                                >
                                                    {status}
                                                </span>

                                            </div>

                                            <div className="admin-booking-date">
                                                <FiCalendar />

                                                <span>
                                                    {formatDate(
                                                        getEventDate(booking)
                                                    )}
                                                </span>
                                            </div>

                                        </div>

                                        {/* CUSTOMER DETAILS */}

                                        <div className="admin-booking-details">

                                            <div>
                                                <span>Phone</span>
                                                <strong>
                                                    {getPhone(booking) || "-"}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Email</span>
                                                <strong>
                                                    {getEmail(booking) || "-"}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Event Type</span>
                                                <strong>
                                                    {getEventType(booking) || "-"}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Guests</span>
                                                <strong>
                                                    {getGuestCount(booking) || "-"}
                                                </strong>
                                            </div>

                                            <div>
                                                <span>Payment Status</span>
                                                <strong>{paymentStatus}</strong>
                                            </div>

                                            <div>
                                                <span>Total Booking Amount</span>
                                                <strong>
                                                    {hasAmount
                                                        ? `₹ ${formatAmount(amount)}`
                                                        : "Not Set"}
                                                </strong>
                                            </div>

                                        </div>

                                        {/* PAYMENT AMOUNT MANAGEMENT */}

                                        {status.toLowerCase() === "approved" && (

                                            <div className="admin-requirements">

                                                <h4>
                                                    Booking Payment Details
                                                </h4>

                                                <div className="admin-form-field">

                                                    <label
                                                        htmlFor={`amount-${bookingId}`}
                                                    >
                                                        Total Booking Amount (₹)
                                                    </label>

                                                    <input
                                                        id={`amount-${bookingId}`}
                                                        type="number"
                                                        min="1"
                                                        step="0.01"
                                                        placeholder="Enter total booking amount"
                                                        value={
                                                            amountInputs[bookingId] !== undefined
                                                                ? amountInputs[bookingId]
                                                                : getAmount(booking)
                                                        }
                                                        disabled={paymentLocked}
                                                        onChange={(e) =>
                                                            setAmountInputs(
                                                                (previous) => ({
                                                                    ...previous,
                                                                    [bookingId]: e.target.value,
                                                                })
                                                            )
                                                        }
                                                    />

                                                </div>

                                                {hasAmount && (

                                                    <div className="admin-booking-details">

                                                        <div>
                                                            <span>Advance (50%)</span>
                                                            <strong>
                                                                ₹ {formatAmount(
                                                                    advanceAmount
                                                                )}
                                                            </strong>
                                                        </div>

                                                        <div>
                                                            <span>Balance (50%)</span>
                                                            <strong>
                                                                ₹ {formatAmount(
                                                                    balanceAmount
                                                                )}
                                                            </strong>
                                                        </div>

                                                    </div>

                                                )}

                                                {paymentLocked && (
                                                    <p>
                                                        The amount cannot be changed
                                                        while payment is pending
                                                        verification or after advance
                                                        payment has been verified.
                                                    </p>
                                                )}

                                                {!paymentLocked && (
                                                    <button
                                                        type="button"
                                                        className="admin-approve-btn"
                                                        disabled={
                                                            updatingId === bookingId
                                                        }
                                                        onClick={() =>
                                                            handleSetBookingAmount(
                                                                bookingId
                                                            )
                                                        }
                                                    >
                                                        {updatingId === bookingId
                                                            ? "Saving Amount..."
                                                            : hasAmount
                                                                ? "Update Booking Amount"
                                                                : "Save Booking Amount"}
                                                    </button>
                                                )}

                                            </div>

                                        )}

                                        {/* WHATSAPP PAYMENT LINK */}

                                        {status.toLowerCase() === "approved" &&
                                            hasAmount && (

                                                <div className="admin-whatsapp-payment">

                                                    <div>
                                                        <h4>
                                                            Customer Payment Notification
                                                        </h4>

                                                        <p>
                                                            Send the approved booking
                                                            amount and payment link
                                                            directly to the customer's
                                                            WhatsApp.
                                                        </p>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        className="admin-whatsapp-btn"
                                                        onClick={() =>
                                                            handleWhatsAppPaymentLink(
                                                                booking
                                                            )
                                                        }
                                                    >
                                                        <FiMessageCircle />
                                                        Send Payment Link via WhatsApp
                                                    </button>

                                                </div>

                                            )}

                                        {/* UPI TRANSACTION REFERENCE */}

                                        {getTransactionId(booking) && (

                                            <div className="admin-requirements">

                                                <span>
                                                    UPI Transaction Reference
                                                </span>

                                                <p>
                                                    {getTransactionId(booking)}
                                                </p>

                                            </div>

                                        )}

                                        {/* REQUIREMENTS */}

                                        {getRequirements(booking) && (

                                            <div className="admin-requirements">

                                                <span>
                                                    Requirements / Address
                                                </span>

                                                <p>
                                                    {getRequirements(booking)}
                                                </p>

                                            </div>

                                        )}

                                        {/* APPROVE / REJECT */}

                                        {status.toLowerCase() === "pending" && (

                                            <div className="admin-booking-actions">

                                                <button
                                                    type="button"
                                                    className="admin-approve-btn"
                                                    disabled={
                                                        updatingId === bookingId
                                                    }
                                                    onClick={() =>
                                                        handleStatusUpdate(
                                                            bookingId,
                                                            "Approved"
                                                        )
                                                    }
                                                >
                                                    <FiCheck />

                                                    {updatingId === bookingId
                                                        ? "Updating..."
                                                        : "Approve"}
                                                </button>

                                                <button
                                                    type="button"
                                                    className="admin-reject-btn"
                                                    disabled={
                                                        updatingId === bookingId
                                                    }
                                                    onClick={() =>
                                                        handleStatusUpdate(
                                                            bookingId,
                                                            "Rejected"
                                                        )
                                                    }
                                                >
                                                    <FiX />
                                                    Reject
                                                </button>

                                            </div>

                                        )}

                                    </article>

                                );
                            })}

                        </div>

                    )}

                </section>

                {/* MANAGE AVAILABILITY */}

                <section className="admin-availability-section">

                    <div className="admin-section-heading">
                        <div>
                            <h2>Manage Availability</h2>

                            <p>
                                Block dates when the auditorium
                                is unavailable.
                            </p>
                        </div>
                    </div>

                    {/* BLOCK DATE FORM */}

                    <form
                        className="admin-block-date-form"
                        onSubmit={handleBlockDate}
                    >

                        <div className="admin-form-field">

                            <label htmlFor="blockDate">
                                Date
                            </label>

                            <input
                                id="blockDate"
                                type="date"
                                value={blockDateValue}
                                onChange={(e) =>
                                    setBlockDateValue(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="admin-form-field">

                            <label htmlFor="blockRemarks">
                                Reason / Remarks
                            </label>

                            <input
                                id="blockRemarks"
                                type="text"
                                value={blockRemarks}
                                onChange={(e) =>
                                    setBlockRemarks(e.target.value)
                                }
                                placeholder="Maintenance, private event, etc."
                            />

                        </div>

                        <button
                            type="submit"
                            className="admin-block-submit"
                        >
                            <FiLock />
                            Block Date
                        </button>

                    </form>

                    {/* BLOCKED DATES */}

                    <div className="admin-blocked-list">

                        <h3>Blocked Dates</h3>

                        {blockedDates.length === 0 ? (

                            <div className="admin-no-blocked">
                                No blocked dates currently.
                            </div>

                        ) : (

                            blockedDates.map((item, index) => {

                                const date =
                                    normalizeBlockedDate(item);

                                if (!date) return null;

                                return (

                                    <div
                                        className="admin-blocked-item"
                                        key={`${date}-${index}`}
                                    >

                                        <div>
                                            <FiLock />

                                            <strong>
                                                {formatDate(date)}
                                            </strong>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleUnblockDate(date)
                                            }
                                            title="Unblock date"
                                        >
                                            <FiUnlock />
                                            Unblock
                                        </button>

                                    </div>

                                );
                            })

                        )}

                    </div>

                </section>

                {/* FOOTER */}

                <footer className="admin-footer">

                    <FiLock />

                    <span>
                        SUSA Thirumal Auditorium · Admin Management
                    </span>

                </footer>

            </main>

        </div>
    );
};

export default Admin;
