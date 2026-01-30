const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";
let lastInputIsOperator = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            currentInput = "";
            display.textContent = "0";
            lastInputIsOperator = false;
            return;
        }

        if (value === "=") {
            try {
                currentInput = currentInput
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-");

                currentInput = eval(currentInput).toString();
                display.textContent = currentInput;
                lastInputIsOperator = false;
            } catch {
                display.textContent = "Error";
                currentInput = "";
            }
            return;
        }

        if ("+×÷−".includes(value)) {
            if (lastInputIsOperator) return;
            lastInputIsOperator = true;
        } else {
            lastInputIsOperator = false;
        }

        currentInput += value;
        display.textContent = currentInput;
    });
});
