const BACKEND_URL = "https://animeflow-backend.onrender.com";

const promptInput = document.getElementById("prompt");
const durationInput = document.getElementById("duration");
const aspectRatioInput = document.getElementById("aspectRatio");
const styleInput = document.getElementById("style");

const generateBtn = document.getElementById("generateBtn");
const statusBox = document.getElementById("status");
const videoPreview = document.getElementById("videoPreview");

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

generateBtn.addEventListener("click", async () => {
    const prompt = promptInput.value.trim();
    const duration = Number(durationInput.value);
    const aspectRatio = aspectRatioInput.value;
    const style = styleInput.value;

    if (!prompt) {
        statusBox.textContent = "Please describe your anime story first!";
        return;
    }

    generateBtn.disabled = true;
    statusBox.textContent = "Sending your video settings...";

    try {
        const response = await fetch(`${BACKEND_URL}/api/video`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt,
                duration,
                aspectRatio,
                style
            })
        });

        const data = await response.json();

        if (response.status === 501 && data.videoSettings) {
            statusBox.textContent =
                "✅ Settings received successfully!\n" +
                "Duration: " + data.videoSettings.duration + " seconds\n" +
                "Aspect Ratio: " + data.videoSettings.aspectRatio + "\n" +
                "Style: " + data.videoSettings.style +
                "\n\nActual video generation is not connected yet.";

        } else if (!response.ok) {
            throw new Error(data.message || "Request failed.");
        } else {
            statusBox.textContent = "Request completed.";
        }

    } catch (error) {
        statusBox.textContent = "❌ " + error.message;

    } finally {
        generateBtn.disabled = false;
    }
});

checkBackend();
