let currentIndex = 0;
let images = [];

// Open lightbox on image click
document.querySelectorAll('.gallery-item img').forEach((img, index) => {
  img.addEventListener('click', () => {
    images = Array.from(document.querySelectorAll('.gallery-item img'));
    currentIndex = index;
    openLightbox(img.src);
  });
});

function openLightbox(src) {
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function changeSlide(step) {
  currentIndex += step;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;
  document.getElementById("lightbox-img").src = images[currentIndex].src;
}

// Filter Images by category
function filterImages(category) {
  const items = document.querySelectorAll(".gallery-item");
  items.forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}
