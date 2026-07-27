// const display = document.getElementById("display");

// // Add value to display
// function appendValue(value) {
//     display.value += value;
// }

// // Clear all
// function clearDisplay() {
//     display.value = "";
// }

// // Delete last character
// function deleteValue() {
//     display.value = display.value.slice(0, -1);
// }

// // Calculate result
// function calculate() {

//     if (display.value === "") {
//         return;
//     }

//     try {
//         display.value = eval(display.value);
//     } catch (error) {
//         display.value = "Error";

//         setTimeout(() => {
//             display.value = "";
//         }, 1000);
//     }

// }

// const display = document.getElementById("display");
// const buttons = document.querySelectorAll("button");

// buttons.forEach((button) => {

//     button.addEventListener("click", () => {

//         const value = button.textContent;

//         // AC
//         if (value === "AC") {
//             display.value = "";
//         }

//         // DEL
//         else if (value === "DEL") {
//             display.value = display.value.slice(0, -1);
//         }

//         // =
//         else if (value === "=") {

//             if (display.value === "") {
//                 return;
//             }

//             try {
//                 display.value = eval(display.value);
//             }
//             catch {
//                 display.value = "Error";

//                 setTimeout(() => {
//                     display.value = "";
//                 }, 1000);
//             }
//         }

//         // ×
//         else if (value === "×") {
//             display.value += "*";
//         }

//         // ÷
//         else if (value === "÷") {
//             display.value += "/";
//         }
//         // −
// else if (value === "−") {
//     display.value += "-";
// }

//         // All Numbers & Operators
//         else {
//             display.value += value;
//         }

//     });

// });

const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        let value = button.textContent;

        if (value === "AC") {
            display.value = "";
        }

        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {

            if (display.value === "") return;

            try {
                display.value = eval(display.value);
            }
            catch {
                display.value = "Error";

                setTimeout(() => {
                    display.value = "";
                }, 1000);
            }
        }

        else {

            // Convert symbols to JavaScript operators
            if (value === "×") value = "*";
            if (value === "÷") value = "/";
            if (value === "−") value = "-";

            display.value += value;
        }

    });

});