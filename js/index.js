const counterValue = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const limitInputIncrement = document.getElementById(
  "counter-range-input-increment",
);
const limitInputDecrement = document.getElementById(
  "counter-range-input-decrement",
);
const limitDisplayIncrement = document.getElementById("limiterInc");
const limitDisplayDecrement = document.getElementById("limiterDec");
const clickCountDisplay = document.getElementById("clickCounts");

let count = 0,
  limitInc = 0,
  limitDec = 0,
  clickeCount = 0;

limitInputIncrement.addEventListener("input", () => {
  limitInc = parseInt(limitInputIncrement.value);
  limitDisplayIncrement.innerHTML = limitInc;
});

limitInputDecrement.addEventListener("input", () => {
  limitDec = parseInt(limitInputDecrement.value);
  limitDisplayDecrement.innerHTML = limitDec;
});

incrementBtn.addEventListener("click", () => {
  if (limitInc == 0) {
    count++;
  }
  for (let index = 0; index < limitInc; index++) {
    count++;
  }
  counterValue.textContent = count;
  clickeCount++;
  clickCountDisplay.textContent = clickeCount;
});

decrementBtn.addEventListener("click", () => {
  if (limitDec == 0) {
    count--;
  }
  for (let index = 0; index < limitDec; index++) {
    count--;
  }
  counterValue.textContent = count;
  clickeCount++;
  clickCountDisplay.textContent = clickeCount;
});
