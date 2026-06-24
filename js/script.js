// Слайдер отзывов
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;
    
    slides.forEach((slide, i) => {
        slide.style.display = i === slideIndex ? 'block' : 'none';
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === slideIndex);
    });
}

function changeSlide(direction) {
    showSlide(slideIndex += direction);
}

function currentSlide(index) {
    showSlide(slideIndex = index);
}

// Инициализация слайдера
if (slides.length > 0) {
    showSlide(slideIndex);
}

// Автоматическое переключение слайдов
setInterval(() => {
    changeSlide(1);
}, 5000);