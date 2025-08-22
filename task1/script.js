const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      result.value = "";
    } 
    else if (button.classList.contains("back")) {
      result.value = result.value.slice(0, -1);
    } 
    else if (button.classList.contains("equal")) {
      try {
        result.value = eval(result.value);
      } catch {
        result.value = "Error";
      }
    } 
    else {
      result.value += value;
    }
  });
});

// Keyboard Support
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
    result.value += key;
  } 
  else if (key === "Enter") {
    try {
      result.value = eval(result.value);
    } catch {
      result.value = "Error";
    }
  } 
  else if (key === "Backspace") {
    result.value = result.value.slice(0, -1);
  } 
  else if (key.toLowerCase() === "c") {
    result.value = "";
  }
});
