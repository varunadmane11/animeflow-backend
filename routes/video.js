const express = require("express");
const router = express.Router();

const allowedStyles = [
  "Anime",
  "2D Cartoon",
  "3D Animation",
  "Storybook",
  "Pixel Art",
  "Vector Art"
];

router.post("/", async (req, res) => {
  try {
    const {
      prompt,
      aspectRatio = "9:16",
      duration = 10,
      characterId = null,
      style = "Anime"
    } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a video prompt."
      });
    }

    const videoDuration = Number(duration);

    if (
      !Number.isInteger(videoDuration) ||
      videoDuration < 3 ||
      videoDuration > 60
    ) {
      return res.status(400).json({
        success: false,
        message: "Video duration must be between 3 and 60 seconds."
      });
    }

    if (!["9:16", "16:9", "1:1"].includes(aspectRatio)) {
      return res.status(400).json({
        success: false,
        message: "Invalid aspect ratio."
      });
    }

    if (!allowedStyles.includes(style)) {
      return res.status(400).json({
        success: false,
        message: "Invalid animation style."
      });
    }

    return res.status(501).json({
      success: false,
      message: "Video settings accepted. Generation provider is not connected yet.",
      videoSettings: {
        prompt: prompt.trim(),
        aspectRatio,
        duration: videoDuration,
        characterId,
        style
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Video generation failed."
    });
  }
});

module.exports = router;
