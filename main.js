const display = document.getElementById("display");

function appendValue(val) {
  display.value += val;
}
function clearDisplay() {
  display.value = "";
}
function backspace() {
  display.value = display.value.slice(0, -1);
}

function scientific(op) {
  let x = eval(display.value) || 0;
  switch (op) {
    case "sqr":
      display.value = Math.pow(x, 2);
      break;
    case "abs":
      display.value = Math.abs(x);
      break;
    case "log":
      display.value = Math.log10(x);
      break;
    case "ln":
      display.value = Math.log(x);
      break;
    case "10x":
      display.value = Math.pow(10, x);
      break;
    case "neg":
      display.value = x * -1;
      break;
    case "fact":
      display.value = factorial(x);
      break;
  }
}

function factorial(n) {
  if (n < 0) return "Error";
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function calculate(val) {
  if (val === "=" || val === "Enter") {
    try {
      display.value = eval(display.value);
    } catch (e) {
      display.value = "Error";
    }
  } else if (val === "Escape") {
    clearDisplay();
  } else if (val === "Backspace") {
    backspace();
  } else {
    appendValue(val);
  }
}

// دعم الكيبورد
window.addEventListener("keydown", (e) => {
  if (
    /[0-9+\-*/.()%]/.test(e.key) ||
    e.key === "Enter" ||
    e.key === "Backspace" ||
    e.key === "Escape"
  ) {
    e.preventDefault();
    calculate(e.key);
  }
});
