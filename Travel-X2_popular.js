const slides = [
  {
    bg: "Travel_pics/travel8.jpeg",
    title: "Explore the sights <br> of the Azores",
    text: "A place where nature and adventure unites",
    link: "#"
  },
  {
    bg: "Travel_pics/travel11.jpeg",
    title: "Discover the Magic of Paris",
    text: "Walk through history and romance",
    link: "#"
  },
  {
    bg: "Travel_pics/travel16.jpeg",
    title: "Escape to the Maldives",
    text: "Crystal-clear waters and warm sunsets",
    link: "#"
  },
  {
    bg: "Travel_pics/travel5.jpeg",
    title: "Experience Hawaii",
    text: "Where luxury meets adventure",
    link: "#"
  }
];

let current = 0;

// GET ELEMENTS
const hero = document.querySelector(".popular-hero");
const heroTitle = document.getElementById("hero-title");
const heroText = document.getElementById("hero-text");
const heroBtn = document.getElementById("hero-btn");

function updateSlide() {
  hero.style.backgroundImage =
    `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url(${slides[current].bg})`;

  heroTitle.innerHTML = slides[current].title;
  heroText.textContent = slides[current].text;
  heroBtn.href = slides[current].link;
}

// NEXT BUTTON
document.getElementById("nextBtn").onclick = () => {
  current = (current + 1) % slides.length;
  updateSlide();
};

// PREVIOUS BUTTON
document.getElementById("prevBtn").onclick = () => {
  current = (current - 1 + slides.length) % slides.length;
  updateSlide();
};
