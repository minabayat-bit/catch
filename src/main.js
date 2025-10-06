import "./style.css";

const startBTnEl = document.getElementById("start");
const screenEl = document.querySelectorAll(".screen");
const containerEl = document.getElementById("container");
const timeBtnEl = document.getElementById("time");
const scoreBtnEl = document.getElementById("score");
const imgBtnEl = document.querySelectorAll(".choose");
let score = 0;
let second = 0;
let selectedEL = {};

startBTnEl.addEventListener("click", () => {
  screenEl[0].classList.add("up");
});

imgBtnEl.forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    const src = img.getAttribute("src");
    console.log(img, src);
    selectedEL = { src };
    screenEl[1].classList.add("up");
    setTimeout(createInsect, 1000);
    startGame();
  });
});

function createInsect() {
  const insert = document.createElement("div");
  insert.classList.add("insert");
  const { x, y } = randomLocation();
  insert.style.top = `${y}px`;
  insert.style.left = `${x}px`;
  insert.innerHTML = `<img src="${selectedEL.src}"/>`;

  insert.addEventListener("click", catchInsert);
  containerEl.appendChild(insert);
}

function randomLocation() {
  const width = window.innerWidth;
  const height = window.innerWidth;
  const x = Math.random() * (width - 200) + 100;
  const y = Math.random() * (height - 200) + 100;
  return { x, y };
}

function catchInsert() {
  increaseScore();
  this.classList.add("caught");
  setTimeout(() => this.remove(), 2000);
  console.log(this);
  addInsects();
}
function addInsects() {
  setTimeout(createInsect, 1000);
  setTimeout(createInsect, 1500);
}
function increaseScore() {
  score++;
  scoreBtnEl.innerHTML = `Score: ${score}`;
}

function startGame() {
  setInterval(increaseTime, 1000);
}
function increaseTime() {
  let m = Math.floor(second / 60);
  let s = second % 60;
  m = m < 10 ? `0${m}` : m;
  s = s < 10 ? `0${s}` : s;
  timeBtnEl.innerHTML = `Time: ${m}:${s}`;
  console.log(second);
  second++;
}
