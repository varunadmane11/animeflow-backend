const express = require("express");
const router = express.Router();

// Anime story generation
router.post("/", async (req, res) => {
  try {
    const { idea, genre, characters } = req.body;

    if (!idea) {
      return res.status(400).json({
        success: false,
        message: "Please enter a story idea."
      });
    }

    res.json({
      success: true,
      message: "Story request received.",
      storySettings: {
        idea,
        genre: genre || "Romance",
        characters: characters || []
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Story generation failed."
    });
  }
});

module.exports = router;
