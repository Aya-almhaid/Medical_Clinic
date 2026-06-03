import express from "express";
import cors from "cors";        // ✅ removed duplicate import
import helmet from "helmet";
import dotenv from 'dotenv';
import connectDB from "./server/config/db.js";
import authRoutes from "./server/routes/auth.Routes.js";
import { errorHandler } from "./server/middleware/errorHandler.Middleware.js";

dotenv.config();
connectDB();

const app = express();  // ✅ must be declared BEFORE any app.use()

// Middleware — order matters
app.use(helmet());
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,           // ✅ fixed typo: was "withentials"
    methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());

// Routes
app.use("/api", authRoutes);

// Error handler must come LAST
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});                              // ✅ closed the missing }); 

const PORT = process.env.PORT || 5000;