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
    <>
      {/* Inline CSS (no logic change) */}
      <style>{`
        .success {
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .success .container {
          max-width: 520px;
          padding: 40px;
          text-align: center;
          border-radius: 18px;
          border: 1px solid #eaeaea;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
          animation: fadeInUp 0.6s ease;
        }

        .success img {
          width: 120px;
          margin-bottom: 20px;
          animation: pop 0.6s ease;
        }

        .success h1 {
          color: #16a34a;
          margin-bottom: 12px;
          font-size: 26px;
        }

        .success p {
          color: #555;
          font-size: 16px;
          margin-bottom: 10px;
        }

        .success .timer {
          margin-top: 15px;
          font-weight: 600;
          color: #444;
        }

        .success .actions {
          margin-top: 25px;
          display: flex;
          justify-content: center;
          gap: 15px;
        }

        .success button {
          padding: 10px 22px;
          font-size: 15px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .success .cancel {
          background: #ff4d4f;
          color: #fff;
        }

        .success .cancel:hover {
          background: #d9363e;
        }

        .success .home {
          background: #2563eb;
          color: #fff;
        }

        .success .home:hover {
          background: #1d4ed8;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pop {
          0% {
            transform: scale(0.6);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

      {/* JSX (unchanged structure & logic) */}
      <section className="success">
        <div className="container">
          <img src="/sandwich.png" alt="success" />
          <h1>🎉 Your Reservation is Confirmed!</h1>
          <p>Thank you for booking with us. We look forward to serving you.</p>

          <p className="timer">
            Redirecting to Home in {countdown} seconds...
          </p>

          <div className="actions">
            <button className="cancel" onClick={cancelBooking}>
              Cancel Booking
            </button>

            <button className="home" onClick={() => navigate("/")}>
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Success;
