/* -------------------------
   Part 2: Functions Demo
-------------------------- */

// Function with parameters and return value
function multiply(a, b) {
  return a * b;
}

// Function demonstrating scope
let globalVar = 10; // Global variable

function scopedCalculation(num) {
  let localVar = 6; // Local variable
  return (num + localVar) * globalVar;
}

// Function to display calculation result
function showCalculation() {
  let result = multiply(6, 7);
  document.getElementById("math-result").innerText = "6 × 7 = " + result;

  // Also show scope-based calculation
  console.log("Scoped calculation (2): " + scopedCalculation(2));
}

/* -------------------------
   Part 3: JS + CSS Animations
-------------------------- */

function toggleBox() {
  let box = document.getElementById("animateTarget");
  box.classList.toggle("animate-active"); // Add/remove class
}
