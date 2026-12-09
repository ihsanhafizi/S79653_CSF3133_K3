/* 1. Automatic Slideshow */
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Increment the slide index
    slideIndex++;

    // Reset to the first slide if the index exceeds the number of slides
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide
    slides[slideIndex - 1].style.display = "block";

    // Call this function again after 3 seconds
    setTimeout(showSlides, 3000);
}

// Initialize the slideshow
showSlides();

/* 2. Progress Bar */
let progress = 0;
let bar = document.getElementById("bar");
let percentage = document.getElementById("percentage");
let increaseButton = document.getElementById("increase-progress");
let resetButton = document.getElementById("reset-progress");

// Increase Progress
increaseButton.addEventListener("click", function() {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        percentage.textContent = progress + "%";
    }
});

// Reset Progress
resetButton.addEventListener("click", function() {
    progress = 0;
    bar.style.width = "0%";
    percentage.textContent = "0%";
});

/* 3. Collapsible Section */
let questions = document.getElementsByClassName("faq-question");
for (let i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function() {
        let answer = this.nextElementSibling;
        if (answer.style.display === "block") {
            answer.style.display = "none";
        }
        else {
            answer.style.display = "block";
        }
    });
}

/* 4. Form Submission */
let form = document.querySelector(".form-container form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you! Your registration has been submitted.");
    form.reset();
});