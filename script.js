// Elements
const slides = document.querySelectorAll(".slide");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const movieOpt = document.getElementById("movie");
const diningOpt = document.getElementById("dining");
const decideOpt = document.getElementById("youChoose");
const restartBtns = document.querySelectorAll(".restartBtn");

function showSlide(id) {
  slides.forEach(slide => slide.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// No button runs away
noBtn.addEventListener("mouseover", () => {
  const container = document.querySelector(".container");
  const boxWidth = container.offsetWidth - noBtn.offsetWidth - 40;
  const boxHeight = container.offsetHeight - noBtn.offsetHeight - 40;

  const randX = Math.random() * boxWidth;
  const randY = Math.random() * boxHeight;

  noBtn.style.position = "absolute";
  noBtn.style.left = randX + "px";
  noBtn.style.top = randY + "px";
});

// Yes button → slide 2
yesBtn.addEventListener("click", () => {
  showSlide("slide2");
});

// Options
movieOpt.addEventListener("click", () => showSlide("slideMovie"));
diningOpt.addEventListener("click", () => showSlide("slideDining"));
decideOpt.addEventListener("click", () => showSlide("slideDecide"));

// Restart
restartBtns.forEach(btn => {
  btn.addEventListener("click", () => showSlide("slide1"));
});
