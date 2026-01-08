const words = ["Web Developer", "Frontend Learner", "Problem Solver"];
let i = 0, j = 0;
let deleting = false;
const typing = document.querySelector(".typing");

function typeEffect() {
  const word = words[i];

  if (!deleting) {
    typing.textContent = word.substring(0, j++);
  } else {
    typing.textContent = word.substring(0, j--);
  }

  if (j === word.length + 1) {
    deleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if (j === 0 && deleting) {
    deleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();

