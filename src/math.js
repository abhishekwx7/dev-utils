function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

// Returns the product of two numbers
function multiply(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Arguments must be numbers");
  }
  return a * b;
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}

function modulo(a, b) {
  return a % b;
}

module.exports = { add, subtract, multiply, divide, modulo };
