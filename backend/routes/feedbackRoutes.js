const express = require("express");
const router = express.Router();
const {
  createFeedback,
  getAllFeedback,
  updateFeedback,
  deleteFeedback
} = require("../controllers/feedbackController");

router.post("/", createFeedback);
router.get("/", getAllFeedback);
router.put("/:id", updateFeedback);     // UPDATE
router.delete("/:id", deleteFeedback);  // DELETE

module.exports = router;
