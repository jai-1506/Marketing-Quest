const express = require("express");
const cors = require("cors");

const connectDB = require("./db");

const contactRoutes = require("./routes/contact");
const playerRoutes = require("./routes/player");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/contact", contactRoutes);
app.use("/player", playerRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Marketing Quest Backend is Running...");
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});