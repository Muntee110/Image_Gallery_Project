// Select Elements
const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentIndex = 0;

// Get visible images after filtering
function getVisibleImages() {
    return [...document.querySelectorAll(".gallery-item")]
        .filter(item => item.style.display !== "none");
}

// Open Lightbox
galleryItems.forEach(item => {
    item.addEventListener("click", () => {

        const visibleImages = getVisibleImages();

        currentIndex = visibleImages.indexOf(item);

        lightboxImg.src =
            item.querySelector("img").src;

        lightbox.classList.add("active");
    });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
});

// Close on Overlay Click
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// Next Image
nextBtn.addEventListener("click", () => {

    const visibleImages = getVisibleImages();

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    lightboxImg.src =
        visibleImages[currentIndex]
        .querySelector("img").src;
});

// Previous Image
prevBtn.addEventListener("click", () => {

    const visibleImages = getVisibleImages();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    lightboxImg.src =
        visibleImages[currentIndex]
        .querySelector("img").src;
});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("active")) return;

    if (e.key === "ArrowRight") {
        nextBtn.click();
    }

    if (e.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (e.key === "Escape") {
        lightbox.classList.remove("active");
    }
});

// Filter Functionality
const filterButtons =
document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            const category =
            item.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });

});