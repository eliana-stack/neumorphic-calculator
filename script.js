const display = document.getElementById('display');
const buttons = document.querySelectorAll('.calc-btn');
const clearBtn = document.getElementById('clearBtn');
const ToggleMode = document.getElementById('ToggleMode');
const html = document.documentElement;
let currentInput ="";

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value==="=") {
            try {
              currentInput = eval(currentInput).toString();
            } catch {
              currentInput="Error";
            }
        } else {
            if (currentInput === '0' || currentInput === "Error") {
              currentInput =value;
            } else {
              currentInput += value;
            }
        }
          display.value =currentInput;
       });      
      });

       clearBtn.addEventListener("click", ()=> {
        currentInput='0';
        display.value = currentInput;
       });

       ToggleMode.addEventListener('click', () => {
        html.classList.toggle ("dark");
       });

