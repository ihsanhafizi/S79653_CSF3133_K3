/* Form elements */
const form = document.getElementById("joinForm");
const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");

/* Update progress bar */
function updateProgress() {
    let completedFields = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    // Calculate percentage
    let progress = completedFields * 25;

    // Update progress bar and percentage text
    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "% Completed";

    // Display message
    if (progress === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

/* Submit registration form */
form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Registration submitted successfully!");
    form.reset();
    updateProgress();
});