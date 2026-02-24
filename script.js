/* =========================
   DISPLAY INPUT FUNCTIONS
========================= */

/* Add value to display */
function addValue(value) {
    document.getElementById("display").value += value;
}

/* Clear display */
function clearDisplay() {
    document.getElementById("display").value = "";
}

/* Backspace */
function backspace() {
    let current =
        document.getElementById("display").value;

    document.getElementById("display").value =
        current.slice(0, -1);
}


/* =========================
   CALCULATE FUNCTION
========================= */

function calculate() {

    let display =
        document.getElementById("display");

    let expression = display.value;

    if (expression === "") return;

    try {

        /* Convert % into /100 */
        expression = expression.replace(
            /(\d+)%/g,
            "($1/100)"
        );

        let result = eval(expression);

        if (!isFinite(result)) {
            throw "Error";
        }

        /* Add to history */
        addToHistory(display.value + " = " + result);

        display.value = result;

    } catch {

        display.value = "Error";

        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}


/* =========================
   HISTORY FUNCTIONS
========================= */

/* Add entry to history */
function addToHistory(entry) {

    const list =
        document.getElementById("historyList");

    const li =
        document.createElement("li");

    li.textContent = entry;

    /* Click history → reuse */
    li.onclick = function() {

        let expression =
            entry.split("=")[0].trim();

        document.getElementById("display").value =
            expression;
    };

    list.prepend(li);

    saveHistory();
}


/* Save history to browser */
function saveHistory() {

    const items =
        document.querySelectorAll("#historyList li");

    let historyArray = [];

    items.forEach(item => {
        historyArray.push(item.textContent);
    });

    localStorage.setItem(
        "calcHistory",
        JSON.stringify(historyArray)
    );
}


/* Load history on refresh */
function loadHistory() {

    const data =
        JSON.parse(localStorage.getItem("calcHistory"));

    if (!data) return;

    const list =
        document.getElementById("historyList");

    data.forEach(entry => {

        const li =
            document.createElement("li");

        li.textContent = entry;

        li.onclick = function() {

            let expression =
                entry.split("=")[0].trim();

            document.getElementById("display").value =
                expression;
        };

        list.appendChild(li);
    });
}


/* Clear history */
function clearHistory() {

    document.getElementById(
        "historyList"
    ).innerHTML = "";

    localStorage.removeItem("calcHistory");
}


/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener(
    "keydown",
    function(event) {

        const key = event.key;

        if (!isNaN(key) || "+-*/.%".includes(key)) {
            addValue(key);
        }

        else if (key === "Enter") {
            calculate();
        }

        else if (key === "Backspace") {
            backspace();
        }

        else if (key === "Escape") {
            clearDisplay();
        }
    }
);


/* =========================
   LOAD HISTORY ON START
========================= */

window.onload = function() {
    loadHistory();
};