const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Connect all routes
const generateRoute = require("./routes/generate");
const imageRoute = require("./routes/image");
const storyRoute = require("./routes/story");
const characterRoute = require("./routes/character");
const videoRoute = require("./routes/video");
const voiceRoute = require("./routes/voice");
const exportRoute = require("./routes/export");

// Activate routes
app.use("/api/generate", generateRoute);
app.use("/api/image", imageRoute);
app.use("/api/story", storyRoute);
app.use("/api/character", characterRoute);
app.use("/api/video", videoRoute);
app.use("/api/voice", voiceRoute);
app.use("/api/export", exportRoute);

// Home page
app.get("/", (req, res) => {
  res.json({
    name: "ANIMEFLOW AI",
    status: "Backend Connected",
    message: "Welcome to AnimeFlow AI!"
  });
});

// Server health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "All routes are connected!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ANIMEFLOW AI running on port ${PORT}`);
});
