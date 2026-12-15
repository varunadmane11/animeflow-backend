const express = require("express");
const router = express.Router();

// Character management
router.post("/", async (req, res) => {
  try {
    const { name, description, appearance, personality } = req.body;

    if (!name || !description) {
      return res.status(400).json({
        success: false,
        message: "Character name and description are required."
      });
    }

    const character = {
      id: Date.now().toString(),
      name,
      description,
      appearance: appearance || "",
      personality: personality || ""
    };

    res.json({
      success: true,
      message: "Character created successfully.",
      character
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Character creation failed."
    });
  }
});

module.exports = router;
