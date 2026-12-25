// Importing dependencies
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

// Importing custom files
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import swaggerDocument from "./swagger-output.json" with { type: "json" };

// Initializing Express
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("FluxPay Backend is running");
});

app.use("/api/auth", authRoutes);
app.use("/api/transactions", require("./src/routes/transactionRoutes.js"));
app.use("/api/wallet", require("./src/routes/walletRoutes.js"));

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Starting the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`Swagger Docs available at http://localhost:${port}/api-docs`);
});
