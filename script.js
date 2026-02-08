const PASSWORD = "061024"; // change this

const images = [
  "pic1.jpg",
  "pic2.jpg"
];

const letterText = `My Valentine,

Put your full letter here.
Make it honest and from the heart.

Happy Valentine’s Day ❤️`;

let bgIndex = 0;
let bgInterval = null;

/* ---------- BACKGROUND SLIDESHOW ---------- */
function startSlideshow() {
  changeBG();
  bgInterval = setInterval(changeBG, 4000);
}

function changeBG() {
  document.body.style.backgroundImage =
    url('${images[bgIndex]}');
  bgIndex = (bgIndex + 1) % images.length;
}

/* ---------- PASSWORD CHECK ---------- */
function checkPassword() {
  const input = document.getElementById("passInput").value;

  if (input === PASSWORD) {
    unlockSurprise();
  } else {
    shakeCard();
    document.getElementById("error").innerText =
      "DI NAMAN NATIN MONTHSARY YAN AH!!";
  }
}

/* ---------- UNLOCK SEQUENCE ---------- */
function unlockSurprise() {
  document.getElementById("error").innerText = "";

  // remove blur reveal effect
  document.body.style.filter = "blur(0px)";

  // play music
  document.getElementById("bgmusic").play();

  // show letter with typing effect
  const box = document.getElementById("letter");
  box.style.display = "block";
  typeLetter(box, letterText);

  // start photos
  startSlideshow();
}

/* ---------- TYPING EFFECT ---------- */
function typeLetter(element, text) {
  let i = 0;
  element.innerText = "";

  const timer = setInterval(() => {
    element.innerText += text[i];
    i++;
    if (i >= text.length) clearInterval(timer);
  }, 35);
}

/* ---------- WRONG PASSWORD SHAKE ---------- */
function shakeCard() {
  const card = document.querySelector(".card");
  card.animate([
    { transform: "translateX(0)" },
    { transform: "translateX(-8px)" },
    { transform: "translateX(8px)" },
    { transform: "translateX(0)" }
  ], {
    duration: 300
  });
}
You sent
<style>
body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #222;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-size: cover;
    background-position: center;
    transition: background-image 1s ease-in-out, filter 1.2s ease;
    filter: blur(8px); /* blurred before unlock */
}

/* mobile friendly */
.card {
    background: rgba(255,255,255,0.92);
    width: 92%;
    max-width: 600px;
    padding: 24px;
    border-radius: 20px;
    text-align: center;
    animation: popIn .6s ease;
}

@keyframes popIn {
    from { transform: scale(.8); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

input, button {
    padding: 12px;
    border-radius: 12px;
    border: 1px solid #ccc;
    margin-top: 10px;
    width: 80%;
    max-width: 260px;
}

button {
    background: #e63946;
    color: white;
    border: none;
    cursor: pointer;
    transition: transform .15s ease;
}

button:hover {
    transform: scale(1.05);
}

.letter {
    margin-top: 20px;
    white-space: pre-line;
    display: none;
    font-size: 17px;
    line-height: 1.5;
    min-height: 120px;
}

#error {
    color: red;
    height: 20px;
}
</style>