//your JS code here. If required.
const output = document.getElementById("output");
let btn = document.getElementById("download-images-button");
let loadingDiv = document.getElementById("loading");
let errorDiv = document.getElementById("error");

if (!btn) {
  btn = document.createElement("button");
  btn.id = "download-images-button";
  btn.textContent = "Download Images";
  document.body.insertBefore(btn, output);
}

if (!loadingDiv) {
  loadingDiv = document.createElement("div");
  loadingDiv.id = "loading";
  loadingDiv.style.display = "none";
  loadingDiv.textContent = "Loading...";
  document.body.insertBefore(loadingDiv, output);
}

if (!errorDiv) {
  errorDiv = document.createElement("div");
  errorDiv.id = "error";
  document.body.insertBefore(errorDiv, output);
}

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image's URL: ${url}`));
  });
}

function downloadImages(imageList = images) {
  const list = Array.isArray(imageList) ? imageList : images;
  loadingDiv.style.display = "block";
  errorDiv.textContent = "";
  output.innerHTML = "";

  const promises = list.map((item) => {
    const url = typeof item === "string" ? item : item.url;
    return downloadImage(url);
  });

  return Promise.all(promises)
    .then((loadedImages) => {
      loadingDiv.style.display = "none";
      loadedImages.forEach((img) => {
        output.appendChild(img);
      });
    })
    .catch((err) => {
      loadingDiv.style.display = "none";
      errorDiv.textContent = err.message;
    });
}

btn.addEventListener("click", () => downloadImages(images));

window.downloadImage = downloadImage;
window.downloadImages = downloadImages;
