const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});
const projectButtons = document.querySelectorAll(".project-card button");

projectButtons.forEach(button => {
    button.addEventListener("click", function () {
        alert("Project details will be available soon.");
    });
});