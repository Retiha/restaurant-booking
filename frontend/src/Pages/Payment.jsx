import React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const navigate = useNavigate();

  const handlePayment = () => {
    toast.loading("Processing payment...");

    setTimeout(() => {
      toast.dismiss();
      toast.success("Payment Successful!");
      navigate("/success");
    }, 2000);
  };

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        .payment {
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .payment .container {
          background: #ffffff;
          padding: 40px 50px;
          border-radius: 16px;
          text-align: center;
          width: 100%;
          max-width: 400px;
          border: 1px solid #eaeaea;
          box-shadow: 0 12px 25px rgba(0, 0, 0, 0.08);
        }

        .payment h1 {
          font-size: 26px;
          margin-bottom: 15px;
          color: #222;
        }

        .payment p {
          font-size: 20px;
          font-weight: 600;
          color: #555;
          margin-bottom: 30px;
        }

        .payment button {
          width: 100%;
          padding: 14px;
          font-size: 18px;
          font-weight: bold;
          background: #2563eb;
          color: #fff;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .payment button:hover {
          background: #1d4ed8;
          box-shadow: 0 8px 16px rgba(37, 99, 235, 0.35);
        }

        .payment button:active {
          transform: scale(0.97);
        }
      `}</style>

      {/* JSX */}
      <section className="payment">
        <div className="container">
          <h1>Complete Your Payment</h1>
          <p>Amount: ₹500</p>

          <button onClick={handlePayment}>
            Pay ₹500
          </button>
        </div>
      </section>
    </>
  );
};

export default Payment;
