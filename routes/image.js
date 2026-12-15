const express = require("express");
const router = express.Router();

// Anime image generation
router.post("/", async (req, res) => {
  try {
    const { prompt, style } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Please enter an image prompt."
      });
    }

    res.status(501).json({
      success: false,
      message: "Image generation service is not connected yet.",
      settings: {
        prompt,
        style: style || "Anime"
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Image generation failed."
    });
  }
});

module.exports = router;
