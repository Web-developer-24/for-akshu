const dialog = document.getElementById("dialog");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const dialogText = document.getElementById("dialogText");

const messages = [
    "Do you love me? 🥺❤️",
    "Are you really sure? 😏",
    "Think again 👀💗",
    "Don’t break my heart 💔",
    "Come on… just say yes 🥹",
    "My heart is waiting 😌❤️",
    "This is getting serious 👀",
    "You know the answer 😉",
    "I’ll keep asking 😄💘",
    "Last last chance 😜❤️"
];

let msgIndex = 0;
let accepted = false;

function moveDialogRandomly() {
    if (accepted) return;

    const maxX = window.innerWidth - dialog.offsetWidth;
    const maxY = window.innerHeight - dialog.offsetHeight;

    dialog.style.left = Math.random() * maxX + "px";
    dialog.style.top = Math.random() * maxY + "px";

    msgIndex = (msgIndex + 1) % messages.length;
    dialogText.textContent = messages[msgIndex];
}

// ❌ No button click
noBtn.addEventListener("click", (e) => {
    e.stopPropagation();   // 🔥 important
    moveDialogRandomly();
});

// 🖱️ Click on dialog background only (NOT buttons)
dialog.addEventListener("mousedown", (e) => {
    if (e.target.tagName === "BUTTON") return;
    moveDialogRandomly();
});

// ✅ Yes button = allow entry
yesBtn.addEventListener("click", (e) => {
    e.stopPropagation();   // 🔥 stops dialog listener
    accepted = true;
    window.location.href = "welcome.html";
});
