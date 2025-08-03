const messages = [
  "Are you sure?",
  "Really sure?",
  "Are you positive",
  "Pookie Please...",
  "Just think about it!",
  "If you say no, I will be really sad :(",
  "I will be very sad :(",
  "I will be really really sad :(",
  "Ok fine, I will stop asking...",
  "Just kidding, say yes please! 💓",
];

let messageIndex = 0;

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;
  const currSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currSize * 1.5}px`;
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}
