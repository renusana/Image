const slides = document.querySelectorAll('.slide');
const thumbs = document.querySelectorAll('.thumb');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
let autoSlide;

// Show current slide
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        thumbs[i].classList.toggle('active', i === index);
    });
}

// Next / Prev functions
function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

// Thumbnail click
thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
        currentIndex = i;
        showSlide(currentIndex);
        resetAutoSlide();
    });
});

// Auto slide
function startAutoSlide() {
    autoSlide = setInterval(nextSlide, 3000); // 3 seconds
}

function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
}

// Button events
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

// Initialize
showSlide(currentIndex);
startAutoSlide();
