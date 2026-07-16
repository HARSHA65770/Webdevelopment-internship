/**
 * Cognifyz Technologies - Web Developer Internship
 * Level 3, Task 1: Image Manipulation (Gallery Lightbox & Slideshow)
 * 
 * Study this script to see how array indexing, interval timers, class toggling,
 * and keyboard event bindings are implemented in vanilla JavaScript.
 */

document.addEventListener("DOMContentLoaded", () => {
    initLightboxGallery();
    initSlideshow();
});

// ==========================================
// 1. LIGHTBOX GALLERY LOGIC (Task 1.1)
// ==========================================
function initLightboxGallery() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    // Convert NodeList to Array to easily find image indexes
    const itemsArray = Array.from(galleryItems);
    let currentImageIndex = 0;

    // Helper: Show specific image in lightbox
    function showImage(index) {
        // Adjust index bounds (wrap around)
        if (index < 0) {
            index = itemsArray.length - 1;
        } else if (index >= itemsArray.length) {
            index = 0;
        }
        
        currentImageIndex = index;
        const targetItem = itemsArray[currentImageIndex];
        
        // Extract paths from custom HTML attributes
        const fullImageUrl = targetItem.getAttribute("data-full");
        const imageCaptionText = targetItem.getAttribute("data-caption");

        // Inject into modal elements
        lightboxImg.src = fullImageUrl;
        lightboxCaption.textContent = imageCaptionText;
    }

    // Attach click events to all thumbnails
    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            showImage(index);
            // Open modal by adding active class
            lightboxModal.classList.add("active");
        });
    });

    // Close Lightbox handler
    function closeLightbox() {
        lightboxModal.classList.remove("active");
        // Clear image source to stop loading in background
        lightboxImg.src = "";
    }

    lightboxClose.addEventListener("click", closeLightbox);
    
    // Close when clicking modal backdrop
    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Prev / Next button click listeners
    lightboxPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        showImage(currentImageIndex - 1);
    });

    lightboxNext.addEventListener("click", (e) => {
        e.stopPropagation();
        showImage(currentImageIndex + 1);
    });

    // Keyboard controls for better user experience
    document.addEventListener("keydown", (e) => {
        // Only trigger if lightbox modal is currently open
        if (!lightboxModal.classList.contains("active")) return;

        if (e.key === "Escape") {
            closeLightbox();
        } else if (e.key === "ArrowLeft") {
            showImage(currentImageIndex - 1);
        } else if (e.key === "ArrowRight") {
            showImage(currentImageIndex + 1);
        }
    });
}

// ==========================================
// 2. IMAGE SLIDESHOW LOGIC (Task 1.2)
// ==========================================
function initSlideshow() {
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const slidePrev = document.getElementById("slidePrev");
    const slideNext = document.getElementById("slideNext");
    const playPauseBtn = document.getElementById("slidePlayPause");

    let currentSlideIndex = 0;
    let slideshowInterval = null;
    let isPlaying = true;
    const slideDuration = 4000; // Time in milliseconds (4 seconds)

    // Function: Set active slide
    function goToSlide(index) {
        // Wrap-around bounds
        if (index < 0) {
            index = slides.length - 1;
        } else if (index >= slides.length) {
            index = 0;
        }

        // Deactivate current slide/dot
        slides[currentSlideIndex].classList.remove("active");
        dots[currentSlideIndex].classList.remove("active");

        // Activate new slide/dot
        currentSlideIndex = index;
        slides[currentSlideIndex].classList.add("active");
        dots[currentSlideIndex].classList.add("active");
    }

    // Function: Advance to next slide
    function nextSlide() {
        goToSlide(currentSlideIndex + 1);
    }

    // Function: Go to previous slide
    function prevSlide() {
        goToSlide(currentSlideIndex - 1);
    }

    // Timer control: Start automatic slide loop
    function startTimer() {
        if (slideshowInterval) clearInterval(slideshowInterval);
        slideshowInterval = setInterval(nextSlide, slideDuration);
    }

    // Timer control: Stop automatic slide loop
    function stopTimer() {
        if (slideshowInterval) {
            clearInterval(slideshowInterval);
            slideshowInterval = null;
        }
    }

    // Arrow button triggers
    slideNext.addEventListener("click", () => {
        nextSlide();
        if (isPlaying) startTimer(); // Restart timer on manual interaction
    });

    slidePrev.addEventListener("click", () => {
        prevSlide();
        if (isPlaying) startTimer(); // Restart timer on manual interaction
    });

    // Dot indicators clicks mapping
    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
            if (isPlaying) startTimer(); // Restart timer
        });
    });

    // Play / Pause button toggle
    playPauseBtn.addEventListener("click", () => {
        if (isPlaying) {
            stopTimer();
            playPauseBtn.textContent = "▶";
            playPauseBtn.setAttribute("aria-label", "Play slideshow");
            isPlaying = false;
        } else {
            startTimer();
            playPauseBtn.textContent = "⏸";
            playPauseBtn.setAttribute("aria-label", "Pause slideshow");
            isPlaying = true;
        }
    });

    // Initialize slideshow
    goToSlide(0);
    startTimer();
}
