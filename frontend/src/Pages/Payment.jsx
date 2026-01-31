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
    <section className="payment">
      <div className="container">
        <h1>Complete Your Payment</h1>
        <p>Amount: ₹500</p>

        <button onClick={handlePayment}>
          Pay ₹500
        </button>
      </div>
    </section>
  );
};

export default Payment;
