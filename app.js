function formatTime(seconds) {
    if (seconds < 60) {
        return `${seconds.toFixed(2)} seconds`;
    }
    const minutes = seconds / 60;
    if (minutes < 60) {
        return `${minutes.toFixed(2)} minutes`;
    }
    const hours = minutes / 60;
    if (hours < 24) {
        return `${hours.toFixed(2)} hours`;
    }
    const days = hours / 24;
    if (days < 365) {
        return `${days.toFixed(2)} days`;
    }
    const years = days / 365;
    return `${years.toFixed(2)} years`;
}

function classifyStrength(seconds) {
    if (seconds < 60) {
        return { label: "Very Weak", className: "strength-very-weak" };
    } else if (seconds < 3600) {
        return { label: "Weak", className: "strength-weak" };
    } else if (seconds < 86400) {
        return { label: "Moderate", className: "strength-moderate" };
    } else if (seconds < 31_536_000) {
        return { label: "Strong", className: "strength-strong" };
    } else {
        return { label: "Very Strong", className: "strength-very-strong" };
    }
}

function analyzePassword(password) {
    if (!password) {
        return null;
    }

    const length = password.length;

    let hasLower = false;
    let hasUpper = false;
    let hasDigit = false;
    let hasSymbol = false;

    for (const c of password) {
        if (/[a-z]/.test(c)) hasLower = true;
        else if (/[A-Z]/.test(c)) hasUpper = true;
        else if (/[0-9]/.test(c)) hasDigit = true;
        else hasSymbol = true;
    }

    let charsetSize = 0;
    if (hasLower) charsetSize += 26;
    if (hasUpper) charsetSize += 26;
    if (hasDigit) charsetSize += 10;
    if (hasSymbol) charsetSize += 10; // упрощённо

    const totalCombinations = Math.pow(charsetSize, length);

    const guessesPerSecond = 1_000_000_000;
    const secondsToCrack = totalCombinations / guessesPerSecond;

    const strengthInfo = classifyStrength(secondsToCrack);
    const readableTime = formatTime(secondsToCrack);

    return {
        password,
        length,
        charsetSize,
        totalCombinations,
        secondsToCrack,
        readableTime,
        strengthLabel: strengthInfo.label,
        strengthClass: strengthInfo.className
    };
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("password-form");
    const input = document.getElementById("password-input");
    const resultDiv = document.getElementById("result");

    const resPassword = document.getElementById("res-password");
    const resLength = document.getElementById("res-length");
    const resCharset = document.getElementById("res-charset");
    const resCombinations = document.getElementById("res-combinations");
    const resTime = document.getElementById("res-time");
    const resStrength = document.getElementById("res-strength");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const pw = input.value.trim();

        const analysis = analyzePassword(pw);
        if (!analysis) {
            alert("Please enter a non-empty password.");
            return;
        }

        resPassword.textContent = analysis.password;
        resLength.textContent = analysis.length;
        resCharset.textContent = analysis.charsetSize;
        resCombinations.textContent = analysis.totalCombinations.toExponential(4);
        resTime.textContent = analysis.readableTime;

        resStrength.textContent = analysis.strengthLabel;
        resStrength.className = analysis.strengthClass;

        resultDiv.classList.remove("hidden");
    });
});
