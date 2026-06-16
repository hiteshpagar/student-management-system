const express = require("express");

const router = express.Router();

const {
  addMarks,
  getMarks,
  updateMark,
  deleteMark,
} = require("../controllers/mark.controller");

router.post("/", addMarks);

router.get("/", getMarks);

router.put("/:id", updateMark);

router.delete("/:id", deleteMark);

module.exports = router;
