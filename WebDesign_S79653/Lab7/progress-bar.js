let progress = 0;

let progressBar = document.getElementById("progress-bar");
let percentage = document.getElementById("percentage");

let increaseButton = document.getElementById("increase-progress");
let resetButton = document.getElementById("reset-progress");

// Increase Progress
increaseButton.addEventListener("click", function() {

    if (progress < 100) {
        progress += 10;

        progressBar.style.width = progress + "%";
        percentage.textContent = progress + "%";
    }

});

// Reset Progress
resetButton.addEventListener("click", function() {

    progress = 0;

    progressBar.style.width = "0%";
    percentage.textContent = "0%";

});