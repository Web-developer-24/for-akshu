const text = `
I don’t know when it happened…
but somewhere between the laughs,
the late-night talks,
and the quiet moments —

you slowly became my favorite thought ❤️

This website…
every animation,
every color,
every line of code —
was made thinking about you.

You inspire me.
You calm me.
You make everything feel lighter.

If love had a language,
this page would be my way of saying:
I choose you.
Every day.
Without hesitation 💖

And this…
this is just the beginning.

This is not just a letter.
It’s a promise —
that I choose you,
today and always.
`;

const letterText = document.getElementById("letter-text");
const letterBox = document.getElementById("letterBox");
const continueBtn = document.getElementById("continueBtn");

let index = 0;

function typeLetter() {
  if (index < text.length) {
    letterText.textContent += text.charAt(index);
    index++;

    // auto scroll
    letterBox.scrollTop = letterBox.scrollHeight;

    setTimeout(typeLetter, 35);
  } else {
    // 🔥 SHOW BUTTON WHEN DONE
    setTimeout(() => {
      continueBtn.classList.add("show");
    }, 500);
  }
}

// button click → story page
continueBtn.addEventListener("click", () => {
  window.location.href = "story.html";
});

typeLetter();
