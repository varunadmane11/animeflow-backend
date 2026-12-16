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
    } = req.body
