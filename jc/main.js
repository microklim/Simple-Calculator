let display = document.querySelector(".display");
let buttons = Array.from(document.querySelectorAll(".btn"));
let theme = document.getElementById("theme");

// HISTORY SAVER ===========================================================================================
let history = JSON.parse(localStorage.getItem('calcHistory') || '[]');
let historyContainer = document.querySelector(".history");
let clearHistoryBtn = document.getElementById("clearHistory");

function updateHistoryDisplay() {
    if (!historyContainer) return;
    historyContainer.innerHTML = '';
    history.forEach (item => {
        let div = document.createElement('div');
        div.textContent = `${item.expression} = ${item.result}`;
        historyContainer.appendChild(div);
    });
}

function saveHistory() {
    localStorage.setItem('calcHistory', JSON.stringify(history));
    updateHistoryDisplay();
}

if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', () => {
        history = [];
        saveHistory();
    });
}

updateHistoryDisplay();

// THEME MODE PERSISTENCE
const savedTheme = localStorage.getItem('themeMode');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    theme.textContent = 'Dark';
} else {
    document.body.classList.remove('dark-mode');
    theme.textContent = 'Light';
}


theme.addEventListener("click", ()=> {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains('dark-mode')) {
        theme.textContent  = "Dark";
        localStorage.setItem('themeMode', 'dark');
    } else {
        theme.textContent = "Light";
        localStorage.setItem('themeMode', 'light');
    }
});

buttons.map((button) => {
    button.addEventListener("click", (e)=> {
        switch (e.target.innerText) {
            case "C":
                display.innerText = '0';
                break;
            case '=':
                try {
                    let result = eval(display.innerText);
                    history.push({ expression: display.innerText, result });
                    saveHistory();
                    display.innerText = result;
                } catch {
                    display.innerText = 'Error';
                }
                break;
        default:
            if (display.innerText === '0' && e.target.innerText !== '.') {
                display.innerText = e.target.innerText;
            }
            else {
                display.innerText += e.target.innerText;
            }
        }
    });
});