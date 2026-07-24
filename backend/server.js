require("dotenv").config();

const express = require("express");
const cors = require("cors");

const diseaseRoutes = require("./routes/diseaseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/disease", diseaseRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Crop Monitoring Backend Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});