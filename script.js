let slides = document.querySelectorAll(".slides img");
let prevBtn = document.querySelector(".prev");
let nextBtn = document.querySelector(".next");

let index = 0;

// Show first image by default
slides[index].classList.add("active");

// Next button click
nextBtn.addEventListener("click", () => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
});

// Previous button click
prevBtn.addEventListener("click", () => {
  slides[index].classList.remove("active");
  index = (index - 1 + slides.length) % slides.length;
  slides[index].classList.add("active");
});

// Auto slideshow (every 3 seconds)
setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 3000);