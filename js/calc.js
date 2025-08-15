const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");
const posNegBtn = document.getElementById("specop-plus-minus");
const percentBtn = document.getElementById("specop-percent");
const squaredBtn = document.getElementById("specop-squared");
let expression = "";

// Add click listeners to all buttons
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // Skip = and C here
    if (
      value === "=" ||
      value === "AC" ||
      value === "C" ||
      value === "+/-" ||
      value === "%" ||
      value === "x²"
    ) {
      return;
    }

    if (expression === "0") expression = "";

    if (value === "x") {
      expression += "*";
    } else if (value === "/") {
      expression += "/";
    } else {
      expression += value;
    }

    display.textContent = expression;

    if (expression.length > 0 && expression !== "0") {
      clearBtn.textContent = "C";
    } else {
      clearBtn.textContent = "AC";
    }
  });
});

posNegBtn.addEventListener("click", () => {
  if (!expression) return;

  if (!/^[-]?\d*\.?\d+$/.test(expression)) return;
  const num = parseFloat(expression);

  if (!isNaN(num)) {
    const neg = num * -1;
    expression = neg.toString();
    display.textContent = expression;
  }
});

percentBtn.addEventListener("click", () => {
    if (!expression) return;
    const num = parseFloat(expression);

    if (!/^[-]?\d*\.?\d+$/.test(expression)) return;

    if(!isNaN(num)) {
        const prcnt = num / 100;
        expression = prcnt.toString();
        display.textContent = expression;
        clearBtn.textContent = "AC";
    }
})

squaredBtn.addEventListener("click", () => {
    if (!expression) return;

    const num = parseFloat(expression);

    if (!/^[-]?\d*\.?\d+$/.test(expression)) return;

    if(!isNaN(num)) {
        const squared = num * num;
        expression = squared.toString();
        display.textContent = expression;
        clearBtn.textContent = "AC";
    }

})

equalsBtn.addEventListener("click", () => {
  try {
    const result = math.evaluate(expression);
    display.textContent = result;
    expression = result.toString();
    clearBtn.textContent = "AC";
  } catch {
    display.textContent = "Error";
    expression = "";
  }
});

// Clear
clearBtn.addEventListener("click", () => {
  if (clearBtn.textContent === "C") {
    // Remove last character
    expression = expression.slice(0, -1);
    display.textContent = expression || "0";

    if (expression.length > 0 && expression !== "0") {
      clearBtn.textContent = "C";
    } else {
      clearBtn.textContent = "AC";
    }
  } else {
    expression = "";
    display.textContent = "";
    clearBtn.textContent = "AC";
  }
});
