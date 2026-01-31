import express from "express";
const router = express.Router();

router.post("/create-order", (req, res) => {
  res.json({
    id: "order_mock_123",
    amount: 50000,
    currency: "INR",
  });
});

router.post("/verify", (req, res) => {
  res.json({ success: true });
});

export default router;
