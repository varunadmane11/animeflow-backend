const BACKEND_URL = "https://animeflow-backend.onrender.com";

const promptInput = document.getElementById("prompt");
const durationInput = document.getElementById("duration");
const aspectRatioInput = document.getElementById("aspectRatio");
const styleInput = document.getElementById("style");

const generateBtn = document.getElementById("generateBtn");
const statusBox = document.getElementById("status");
const videoPreview = document.getElementById("videoPreview");

// Check backend connection
async function checkBackend() {
    statusBox.textContent = "Connecting to AnimeFlow AI...";

    try {
        const response = await fetch(BACKEND_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error("Backend connection failed.");
        }

        statusBox.textContent = "✅ " + data.message;

    } catch (error) {
        statusBox.textContent = "❌ Backend connection failed.";
    }
}

// Generate video request
generateBtn.addEventListener("click", async () => {

    const prompt = promptInput.value.trim();
    const duration = Number(durationInput.value);
    const aspectRatio = aspectRatioInput.value;
    const style = styleInput.value;

    if (!prompt) {
        statusBox.textContent = "Please describe your anime story first!";
        return;
    }

    if (duration < 3 || duration > 60) {
        statusBox.textContent = "Duration must be between 3 and 60 seconds.";
        return;
    }

    generateBtn.disabled = true;
    statusBox.textContent = "Sending your video settings...";

    videoPreview.hidden = true;

    try {
        const response = await fetch(`${BACK
