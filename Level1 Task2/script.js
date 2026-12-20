const colorButton = document.querySelector("#color-button");
const greetingButton = document.querySelector("#greeting-button");
const greetingDialog = document.querySelector("#greeting-dialog");
const greetingMessage = document.querySelector("#greeting-message");
const closeGreetingButton = document.querySelector("#close-greeting");
const calculator = document.querySelector("#calculator");
const result = document.querySelector("#result");
const buttonColors = ["#16a34a", "#dc2626", "#7c3aed", "#ea580c", "#0891b2", "#db2777"];
let currentButtonColorIndex = -1;

colorButton.addEventListener("click", () => {
  if (currentButtonColorIndex === -1) {
    currentButtonColorIndex = Math.floor(Math.random() * buttonColors.length);
  } else {
    const colorOffset = Math.floor(Math.random() * (buttonColors.length - 1)) + 1;
    currentButtonColorIndex = (currentButtonColorIndex + colorOffset) % buttonColors.length;
  }

  colorButton.style.backgroundColor = buttonColors[currentButtonColorIndex];
});

greetingButton.addEventListener("click", () => {
  const hour = new Date().getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good morning!";
  } else if (hour < 18) {
    greeting = "Good afternoon!";
  } else {
    greeting = "Good evening!";
  }

  greetingMessage.textContent = greeting;
  greetingDialog.showModal();
});

closeGreetingButton.addEventListener("click", () => {
  greetingDialog.close();
});

calculator.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstNumber = document.querySelector("#number-one").valueAsNumber;
  const secondNumber = document.querySelector("#number-two").valueAsNumber;
  result.textContent = `Result: ${firstNumber + secondNumber}`;
});
