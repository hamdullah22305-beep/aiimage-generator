const promptInput = document.getElementById("promptInput");
const generateBtn = document.getElementById("generateBtn");
const statusText = document.getElementById("statusText");
const resultImage = document.getElementById("resultImage");
const downloadBtn = document.getElementById("downloadBtn");

function generateImage() {
  const prompt = promptInput.value.trim();

  if (prompt === "") {
    alert("Please describe an image first");
    return;
  }

  // Purani tasveer chhupa do, loading dikhao
  resultImage.style.display = "none";
  downloadBtn.style.display = "none";
  statusText.style.display = "block";
  statusText.textContent = "AI is creating your image, please wait...";
  generateBtn.textContent = "Generating...";
  generateBtn.disabled = true;

  // AI ko prompt bhejo
  const imageUrl =
    "https://image.pollinations.ai/prompt/" +
    encodeURIComponent(prompt) +
    "?width=1024&height=1024&seed=" + Math.floor(Math.random() * 100000);

  resultImage.src = imageUrl;

  // Jab tasveer ban jaye
  resultImage.onload = function () {
    statusText.style.display = "none";
    resultImage.style.display = "block";
    downloadBtn.href = imageUrl;
    downloadBtn.style.display = "inline-block";
    generateBtn.textContent = "Generate";
    generateBtn.disabled = false;
  };

  // Agar koi masla ho jaye
  resultImage.onerror = function () {
    statusText.textContent = "Something went wrong, please try again";
    generateBtn.textContent = "Generate";
    generateBtn.disabled = false;
  };
}

generateBtn.addEventListener("click", generateImage);

promptInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    generateImage();
  }
});