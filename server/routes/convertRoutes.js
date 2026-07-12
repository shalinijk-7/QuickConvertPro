const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const { convertFile } = require("../controllers/convertController");

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() +
        "-" +
        Math.floor(Math.random() * 100000) +
        path.extname(file.originalname)
    );
  },
});

const upload = multer({
  storage,
});

router.post("/convert", upload.single("file"), convertFile);

module.exports = router;