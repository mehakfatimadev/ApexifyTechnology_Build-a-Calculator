let display = document.getElementById("display");

function appendValue(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculateResult() {
  try {
    display.innerText = eval(display.innerText.replace("÷","/").replace("×","*"));
  } catch {
    display.innerText = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
  if (event.key >= "0" && event.key <= "9" || "+-*/.".includes(event.key)) {
    appendValue(event.key);
  } else if (event.key === "Enter") {
    calculateResult();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
