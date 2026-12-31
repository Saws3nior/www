const openGiftButton = document.getElementById("openGift");
const surpriseSection = document.getElementById("surprise");

openGiftButton.addEventListener("click", function () {
    surpriseSection.hidden = false;
    openGiftButton.textContent = "yey ♡";
});