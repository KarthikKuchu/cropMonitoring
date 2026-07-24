const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  detectDisease,
} = require("../controllers/diseaseController");

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// POST /api/disease/detect
router.post("/detect", upload.single("image"), detectDisease);

module.exports = router;