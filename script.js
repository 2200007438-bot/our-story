const openLetterBtn = document.getElementById("openLetterBtn");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const letterModal = document.getElementById("letterModal");
const letterOverlay = document.querySelector(".letter-overlay");

function openLetter() {
    letterModal.classList.add("active");
    letterModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeLetter() {
    letterModal.classList.remove("active");
    letterModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

openLetterBtn.addEventListener("click", openLetter);

closeLetterBtn.addEventListener("click", closeLetter);

letterOverlay.addEventListener("click", closeLetter);

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeLetter();
    }
});