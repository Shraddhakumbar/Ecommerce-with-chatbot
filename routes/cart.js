import express from "express";
import User from "../models/user.js"; // only import User
import { ensureAuth } from "../middleware/loggenin.js";

const router = express.Router();

// Protect all routes
router.use(ensureAuth);

// Add to cart
router.post("/add", async (req, res) => {
  const { productId, quantity, size } = req.body;
  const user = await User.findById(req.user._id);

  if (!user) return res.status(404).json({ msg: "User not found" });

  const itemIndex = user.cart.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (itemIndex > -1) {
    user.cart[itemIndex].quantity += quantity;
  } else {
    user.cart.push({ productId, quantity, size });
  }

  await user.save();
  res.json({ msg: "Item added to cart", cart: user.cart });
});

export default router;
