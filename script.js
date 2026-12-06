document.addEventListener("DOMContentLoaded", () => {
    const openButton = document.getElementById("openButton");
    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const responseMessage = document.getElementById("responseMessage");
    const buttonArea = document.querySelector(".rsvp-buttons");
    const weddingMusic = document.getElementById("weddingMusic");

    const playMusicOnInteraction = async () => {
        weddingMusic.muted = false;
        weddingMusic.volume = 0.7;
        try {
            await weddingMusic.play();
        } catch (error) {
            // Browsers may block audio until another interaction.
        }
    };

    // Muted autoplay starts without a visible control. The first gesture enables sound.
    weddingMusic.play().catch(() => {});
    document.addEventListener("pointerdown", playMusicOnInteraction, { once: true });
    document.addEventListener("keydown", playMusicOnInteraction, { once: true });

    openButton.addEventListener("click", () => {
        document.querySelector(".rsvp").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            block: "center"
        });

        openButton.textContent = "With love, Jerin & Nimmy";
    });

    yesButton.addEventListener("click", () => {
        responseMessage.textContent = "Yay — we cannot wait to celebrate with you! ♥";
        responseMessage.classList.remove("hidden");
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

    const ESCAPE_DELAY = 120;
    let lastEscapeTime = 0;

    const moveNoButton = (pointerX = null, pointerY = null) => {
        const now = Date.now();
        if (now - lastEscapeTime < ESCAPE_DELAY) return;

        const noRect = noButton.getBoundingClientRect();
        const yesRect = yesButton.getBoundingClientRect();
        const areaRect = buttonArea.getBoundingClientRect();
        const maxX = Math.max(0, areaRect.width - noRect.width);
        const maxY = Math.max(0, areaRect.height - noRect.height);

        for (let attempt = 0; attempt < 80; attempt += 1) {
            const newX = Math.random() * maxX;
            const newY = Math.random() * maxY;
            const left = areaRect.left + newX;
            const top = areaRect.top + newY;

            const overlapsYes =
                left < yesRect.right + 24 &&
                left + noRect.width > yesRect.left - 24 &&
                top < yesRect.bottom + 24 &&
                top + noRect.height > yesRect.top - 24;

            if (pointerX !== null && pointerY !== null) {
                const candidateCenterX = left + noRect.width / 2;
                const candidateCenterY = top + noRect.height / 2;
                if (Math.hypot(pointerX - candidateCenterX, pointerY - candidateCenterY) < 100) {
                    continue;
                }
            }

            if (!overlapsYes) {
                noButton.style.left = `${newX}px`;
                noButton.style.top = `${newY}px`;
                lastEscapeTime = now;
                return;
            }
        }
    };

    buttonArea.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;

        const noRect = noButton.getBoundingClientRect();
        const noCenterX = noRect.left + noRect.width / 2;
        const noCenterY = noRect.top + noRect.height / 2;

        if (Math.hypot(event.clientX - noCenterX, event.clientY - noCenterY) < 150) {
            moveNoButton(event.clientX, event.clientY);
        }
    });

    noButton.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        moveNoButton(event.clientX, event.clientY);
    });

    noButton.addEventListener("touchmove", (event) => {
        event.preventDefault();
        const touch = event.touches[0];
        if (touch) moveNoButton(touch.clientX, touch.clientY);
    }, { passive: false });

    noButton.addEventListener("click", (event) => {
        event.preventDefault();
        moveNoButton(event.clientX, event.clientY);
        responseMessage.textContent = "We will miss you, and send you all our love.";
    });
});
