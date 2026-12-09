document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".collapsible");
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = this.nextElementSibling;
            // Toggle active class
            this.classList.toggle("active");

            // Expand or collapse content
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                content.classList.remove("show");
            } else {
                content.classList.add("show");
                content.style.maxHeight =
                    content.scrollHeight + "px";
            }
        });
    });
});