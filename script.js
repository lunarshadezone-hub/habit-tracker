function toggleCheck(button) {
    let key = button.getAttribute("data-key");

    if (button.style.backgroundColor === "lightgreen") {
        button.style.backgroundColor = "";
        localStorage.setItem(key, "false");
    } else {
        button.style.backgroundColor = "lightgreen";
        localStorage.setItem(key, "true");
    }
}


function loadSavedStates() {
    let buttons = document.querySelectorAll(".habit-btn");

    buttons.forEach(function(button) {
        let key = button.getAttribute("data-key");
        let saved = localStorage.getItem(key);

        if (saved === "true") {
            button.style.backgroundColor = "lightgreen";
        }
    });
}

loadSavedStates();