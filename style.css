document.addEventListener("DOMContentLoaded", () => {
    const openButton = document.getElementById("openButton");
    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const responseMessage = document.getElementById("responseMessage");
    const buttonArea = document.querySelector(".rsvp-buttons");
    const declinePopup = document.getElementById("declinePopup");
    const declineTitle = document.getElementById("declineTitle");
    const popupClose = document.getElementById("popupClose");
    const weddingMusic = document.getElementById("weddingMusic");

    const playMusic = async () => {
        try {
            weddingMusic.muted = false;
            weddingMusic.volume = 0.7;
            await weddingMusic.play();
        } catch (error) {
            // Mobile browsers may require another direct touch.
        }
    };

    document.addEventListener("pointerdown", playMusic, { once: true, passive: true });
    document.addEventListener("touchstart", playMusic, { once: true, passive: true });

    openButton.addEventListener("click", () => {
        playMusic();
        document.querySelector(".rsvp").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "center"
        });
        openButton.textContent = "With love, Jerin & Nimmy";
    });

    yesButton.addEventListener("click", () => {
        playMusic();
        declinePopup.hidden = true;
        responseMessage.textContent = "Yay — we cannot wait to celebrate with you! ♥";
        yesButton.innerHTML = "We will celebrate together <span>♥</span>";
        noButton.style.opacity = "0";
        noButton.style.pointerEvents = "none";

        for (let i = 0; i < 18; i += 1) {
            const petal = document.createElement("span");
            const buttonRect = yesButton.getBoundingClientRect();
            petal.className = "celebration-petal";
            petal.textContent = i % 3 === 0 ? "♥" : "✦";
            petal.style.left = `${buttonRect.left + buttonRect.width / 2}px`;
            petal.style.top = `${buttonRect.top + buttonRect.height / 2}px`;
            petal.style.setProperty("--x", `${Math.random() * 220 - 110}px`);
            petal.style.setProperty("--delay", `${Math.random() * 0.25}s`);
            document.body.appendChild(petal);
            window.setTimeout(() => petal.remove(), 1400);
        }
    });

    const showDeclinePopup = (message) => {
        declineTitle.textContent = message;
        declinePopup.hidden = false;
    };

    popupClose.addEventListener("click", () => {
        declinePopup.hidden = true;
    });

    const moveNoButton = () => {
        const noRect = noButton.getBoundingClientRect();
        const yesRect = yesButton.getBoundingClientRect();
        const areaRect = buttonArea.getBoundingClientRect();
        const maxX = Math.max(0, areaRect.width - noRect.width);
        const maxY = Math.max(0, areaRect.height - noRect.height);

        for (let attempt = 0; attempt < 100; attempt += 1) {
            const newX = Math.random() * maxX;
            const newY = Math.random() * maxY;
            const left = areaRect.left + newX;
            const top = areaRect.top + newY;

            const overlapsYes =
                left < yesRect.right + 18 &&
                left + noRect.width > yesRect.left - 18 &&
                top < yesRect.bottom + 18 &&
                top + noRect.height > yesRect.top - 18;

            if (!overlapsYes) {
                noButton.style.left = `${newX}px`;
                noButton.style.top = `${newY}px`;
                return;
            }
        }
    };

    let declineAttempt = 0;

    noButton.addEventListener("click", (event) => {
        event.preventDefault();
        playMusic();
        declineAttempt += 1;

        if (declineAttempt === 1) {
            moveNoButton();
            showDeclinePopup("Are you sure? We would love to celebrate with you! ❤️");
        } else if (declineAttempt === 2) {
            moveNoButton();
            showDeclinePopup("Wait — there will be cake, chocolates, and wonderful memories. Will you reconsider? 🍰🍫");
        } else {
            declinePopup.hidden = true;
            responseMessage.textContent = "We will miss you, and send you all our love.";
        }
    });
});
