const d = document.getElementById('display');

function add(v) {
    let start = d.selectionStart;
    d.value = d.value.slice(0, start) + v + d.value.slice(d.selectionEnd);
    d.setSelectionRange(start + v.length, start + v.length);
    d.focus();
}

function clearD() { d.value = ''; d.focus(); }
function moveCursor(dir) { d.setSelectionRange(d.selectionStart + dir, d.selectionStart + dir); d.focus(); }
function backspace() {
    let s = d.selectionStart;
    if (s > 0) {
        d.value = d.value.slice(0, s - 1) + d.value.slice(s);
        d.setSelectionRange(s - 1, s - 1);
    }
    d.focus();
}
function toggleTheme() { document.body.classList.toggle('dark-mode'); }

function calc() {
    try {
        let input = d.value.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^2/g, '**2');
        let processed = input.replace(/π/g, `(${Math.PI})`)
                             .replace(/∛\s*(\d*\.?\d+)/g, 'Math.cbrt($1)')
                             .replace(/√\s*(\d*\.?\d+)/g, 'Math.sqrt($1)')
                             .replace(/=/g, '');
        
        let result = eval(processed);

        // Symbolic Pi Logic
        let piRatio = result / Math.PI;
        if (Math.abs(piRatio - Math.round(piRatio)) < 1e-10 && input.includes('π')) {
            d.value = Math.round(piRatio) + "π";
        } else {
            d.value = Number.isInteger(result) ? result : parseFloat(result.toFixed(4));
        }
    } catch { d.value = "Error"; }
}

function solveX() {
    try {
        let eq = d.value.toLowerCase().replace(/\s+/g, '').replace(/π/g, Math.PI);
        let parts = eq.split('=');
        let left = parts[0], target = eval(parts[1] || "0");

        if (left.includes('x^2')) {
            // ... Quadratic Logic ...
            let a = eval(left.match(/([+-]?(\d*\/)?\d*\.?\d*)x\^2/)?.[1] || "1");
            let b = eval(left.match(/([+-]?(\d*\/)?\d*\.?\d*)x(?!\^2)/)?.[1] || "0");
            let cOnly = left.replace(/[+-]?(\d*\/)?\d*\.?\d*x\^2/g, '').replace(/[+-]?(\d*\/)?\d*\.?\d*x/g, '');
            let c = eval(cOnly || "0") - target;
            let disc = b*b - 4*a*c;
            if (disc < 0) d.value = "No real roots";
            else {
                let x1 = (-b + Math.sqrt(disc))/(2*a), x2 = (-b - Math.sqrt(disc))/(2*a);
                d.value = x1 === x2 ? `x = ${x1}` : `x1=${x1.toFixed(2)}, x2=${x2.toFixed(2)}`;
            }
        } else {
            // Linear Logic with Parentheses support via eval
            let constant = eval(left.replace(/x/g, '(0)'));
            let xWithOne = eval(left.replace(/x/g, '(1)'));
            let coef = xWithOne - constant;
            d.value = "x = " + ((target - constant) / coef);
        }
    } catch { d.value = "Format Error"; }
}
