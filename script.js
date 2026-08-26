// Button Color Change
function changeColor() {
    const btn = document.getElementById("colorBtn");
    btn.style.backgroundColor = btn.style.backgroundColor === "green" ? "orange" : "green";
}

// Greeting Alert
let hour = new Date().getHours();
if (hour < 12) {
    alert("Good Morning!");
} else if (hour < 18) {
    alert("Good Afternoon!");
} else {
    alert("Good Evening!");
}

// Form Submit Alert
function showName(event) {
    event.preventDefault();
    let name = document.getElementById("username").value;
    alert("Hello " + name + "!");
}

// Calculator
function calculate(operator) {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let result;
    if (operator === '+') result = n1 + n2;
    if (operator === '-') result = n1 - n2;
    if (operator === '*') result = n1 * n2;
    if (operator === '/') result = n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
    document.getElementById("result").innerText = "Result: " + result;
}

// Clear Calculator
function clearCalc() {
    document.getElementById("num1").value = '';
    document.getElementById("num2").value = '';
    document.getElementById("result").innerText = '';
}