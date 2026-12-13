
const textTab = document.getElementById("textTab");
const imageTab = document.getElementById("imageTab");
const imageUpload = document.getElementById("imageUpload");
const imageInput = document.getElementById("imageInput");
const imagePreview = document.getElementById("imagePreview");
const prompt = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");
const status = document.getElementById("status");
const videoArea = document.getElementById("videoArea");
const downloadBtn = document.getElementById("downloadBtn");

let currentMode = "text";
let uploadedImage = null;

textTab.addEventListener("click", () => {
  currentMode = "text";
  textTab.classList.add("active");
  imageTab.classList.remove("active");
  imageUpload.hidden = true;
});

imageTab.addEventListener("click", () => {
  currentMode = "image";
  imageTab.classList.add("active");
  textTab.classList.remove("active");
  imageUpload.hidden = false;
});

imageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    status.textContent = "Please select an image.";
    return;
  }

  uploadedImage = file;
  imagePreview.src = URL.createObjectURL(file);
  imagePreview.hidden = false;
  status.textContent = "Image uploaded successfully! 💜";
});

generateBtn.addEventListener("click", () => {
  const description = prompt.value.trim();

  if (!description) {
    status.textContent = "Please describe your video first!";
    prompt.focus();
    return;
  }

  if (currentMode === "image" && !uploadedImage) {
    status.textContent = "Please upload an image first!";
    return;
  }

  const duration = document.getElementById("duration").value;
  const style = document.getElementById("style").value;

  status.textContent = "Your video settings are ready! 💜";

  videoArea.textContent =
    "Prompt: " + description +
    " | Duration: " + duration + " seconds" +
    " | Style: " + style +
    " | Mode: " + currentMode;

  downloadBtn.hidden = true;

  generateBtn.textContent = "✨ Settings Ready";
});

