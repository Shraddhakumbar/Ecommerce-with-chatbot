import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import cartRoutes from "./routes/cart.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middlewares

// Allow frontend at 5173
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// ✅ Configure session
app.use(
  session({
    secret: "secret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // secure:true for HTTPS
  })
);

// ✅ Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);

// ✅ Test route
app.get("/", (req, res) => res.send("Backend is running 🚀"));

// ✅ Products routes
app.get("/products", async (req, res) => {
  try {
    const response = await fetch("https://dummyjson.com/products?limit=1000");
    const data = await response.json();
    res.json(data.products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.get("/products/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const response = await fetch(
      `https://dummyjson.com/products/category/${category}`
    );
    const data = await response.json();
    res.json(data.products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch category products" });
  }
});

// ✅ Start server
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
