const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=";

function generatePassword() {

    let length = document.getElementById("length").value;

    let useUpper = document.getElementById("uppercase").checked;
    let useLower = document.getElementById("lowercase").checked;
    let useNumbers = document.getElementById("numbers").checked;
    let useSymbols = document.getElementById("symbols").checked;

    let chars = "";

    if (useUpper) chars += upper;
    if (useLower) chars += lower;
    if (useNumbers) chars += numbers;
    if (useSymbols) chars += symbols;

    if (chars === "") {
        alert("Select at least one option");
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {

        password += chars[Math.floor(Math.random() * chars.length)];

    }

    document.getElementById("password").value = password;

    checkStrength(password);
}


function copyPassword() {

    let passwordField = document.getElementById("password");

    passwordField.select();

    document.execCommand("copy");

    alert("Copied!");
}


function checkStrength(password) {

    let strength = document.getElementById("strength");

    if (password.length >= 16)
        strength.innerHTML = "🟢 Very Strong";

    else if (password.length >= 12)
        strength.innerHTML = "🟡 Strong";

    else if (password.length >= 8)
        strength.innerHTML = "🟠 Medium";

    else
        strength.innerHTML = "🔴 Weak";
}