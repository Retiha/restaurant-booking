import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Success = () => {
  const [countdown, setCountdown] = useState(10);
  const navigate = useNavigate();

  // Auto redirect countdown
  useEffect(() => {
    const timeoutId = setInterval(() => {
      setCountdown((preCount) => {
        if (preCount === 1) {
          clearInterval(timeoutId);
          navigate("/");
        }
        return preCount - 1;
      });
    }, 1000);

    return () => clearInterval(timeoutId);
  }, [navigate]);

  // Cancel booking
  const cancelBooking = () => {
    toast.success("Booking Cancelled Successfully!");
    navigate("/");
  };

  return (
    <section className="success">
      <div className="container">
        <img src="/sandwich.png" alt="success" />
        <h1>🎉 Your Reservation is Confirmed!</h1>
        <p>Thank you for booking with us. We look forward to serving you.</p>

        <p>Redirecting to Home in {countdown} seconds...</p>

        <div style={{ marginTop: "20px" }}>
          <button
            onClick={cancelBooking}
            style={{
              padding: "10px 20px",
              backgroundColor: "#ff4d4f",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            Cancel Booking
          </button>

          <button
            onClick={() => navigate("/")}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1890ff",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default Success;
