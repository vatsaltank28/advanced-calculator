/* BASIC INPUT */

function addValue(v) {
    document.getElementById("display").value += v;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let val = document.getElementById("display").value;
    document.getElementById("display").value =
        val.slice(0, -1);
}


/* TOGGLE SCIENTIFIC */

function toggleScientific() {

    const panel =
        document.getElementById("scientificPanel");

    if (panel.style.display === "grid") {
        panel.style.display = "none";
    } else {
        panel.style.display = "grid";
    }
}


/* CALCULATE (Degree Mode + Rounding) */

function calculate() {

    let display = document.getElementById("display");
    let exp = display.value;

    if (exp === "") return;

    try {

        /* Percentage */
        exp = exp.replace(/(\d+)%/g, "($1/100)");

        /* Scientific conversions */
        exp = exp.replace(
            /sin\(([^)]+)\)/g,
            "Math.sin(($1)*Math.PI/180)"
        );

        exp = exp.replace(
            /cos\(([^)]+)\)/g,
            "Math.cos(($1)*Math.PI/180)"
        );

        exp = exp.replace(
            /tan\(([^)]+)\)/g,
            "Math.tan(($1)*Math.PI/180)"
        );

        exp = exp.replace(
            /log\(([^)]+)\)/g,
            "Math.log10($1)"
        );

        exp = exp.replace(
            /sqrt\(([^)]+)\)/g,
            "Math.sqrt($1)"
        );

        let result = eval(exp);

        /* Proper Rounding */
        result = parseFloat(result.toFixed(8));

        display.value = result;

    } catch {

        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}