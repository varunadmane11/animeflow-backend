const BACKEND_URL = "https://animeflow-backend.onrender.com";

const promptInput = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");
const statusBox = document.getElementById("status");
const videoPreview = document.getElementById("videoPreview");

// Check backend connection
async function checkBackend() {
    statusBox.textContent = "Connecting to AnimeFlow AI...";

    try {
        const response = await fetch(BACKEND_URL);
        const data = await response.json();

        if (response.ok) {
            statusBox.textContent = "✅ " + data.message;
        } else {
            throw new Error("Backend connection failed");
        }
    } catch (error) {
        statusBox.textContent =
            "❌ Backend connection failed. Please try again.";
    }
}

// Generate button
generateBtn.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();

    if (!prompt) {
        statusBox.textContent = "Please describe your anime scene first!";
        return;
    }

    statusBox.textContent =
        "Your prompt is ready! Checking video generation service...";

    videoPreview.hidden = true;

    try {
        const response = await fetch(BACKEND_URL);
        const data = await response.json();

        if (response.ok) {
            statusBox.textContent =
                "✅ Backend connected! Your prompt is ready. " +
                "The video-generation API still needs to be integrated.";
        } else {
            throw new Error("Service unavailable");
        }
    } catch (error) {
        statusBox.textContent =
            "❌ Could not connect to AnimeFlow AI.";
    }
});

// Check connection when website opens
checkBackend();
