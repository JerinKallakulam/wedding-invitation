document.addEventListener("DOMContentLoaded", () => {
    const openButton = document.getElementById("openButton");
    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const responseMessage = document.getElementById("responseMessage");
    const buttonArea = document.querySelector(".rsvp-buttons");
    const weddingMusic = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");
    const musicLabel = musicButton.querySelector(".music-label");

    let musicPreference = localStorage.getItem("weddingMusicPreference") === "playing";

    const updateMusicUI = (isPlaying) => {
        musicButton.setAttribute("aria-pressed", String(isPlaying));
        musicButton.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
        musicButton.classList.toggle("is-playing", isPlaying);
        musicLabel.textContent = isPlaying ? "Pause music" : "Play music";
    };

    const playMusic = async () => {
        try {
            await weddingMusic.play();
            localStorage.setItem("weddingMusicPreference", "playing");
            musicPreference = true;
            updateMusicUI(true);
        } catch (error) {
            musicLabel.textContent = "Music unavailable";
        }
    };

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

    noButton.addEventListener("click", () => {
        responseMessage.textContent = "We will miss you, and send you all our love.";
        responseMessage.classList.remove("hidden");
    });

    musicButton.addEventListener("click", async () => {
        if (weddingMusic.paused) {
            await playMusic();
        } else {
            weddingMusic.pause();
            localStorage.setItem("weddingMusicPreference", "paused");
            musicPreference = false;
            updateMusicUI(false);
        }
    });

    if (musicPreference) {
        musicLabel.textContent = "Resume music";
        musicButton.setAttribute("aria-label", "Resume music");

        const resumeAfterReload = () => {
            if (!musicPreference || !weddingMusic.paused) return;
            playMusic();
        };

        document.addEventListener("pointerdown", resumeAfterReload, { once: true });
        document.addEventListener("keydown", resumeAfterReload, { once: true });
    }

    const ESCAPE_DISTANCE = 150;
    const ESCAPE_DELAY = 180;
    let lastEscapeTime = 0;

    buttonArea.addEventListener("pointermove", (event) => {
        if (window.matchMedia("(max-width: 600px)").matches) return;

        const now = Date.now();
        if (now - lastEscapeTime < ESCAPE_DELAY) return;

        const noRect = noButton.getBoundingClientRect();
        const yesRect = yesButton.getBoundingClientRect();
        const areaRect = buttonArea.getBoundingClientRect();

        const noCenterX = noRect.left + noRect.width / 2;
        const noCenterY = noRect.top + noRect.height / 2;
        const dx = event.clientX - noCenterX;
        const dy = event.clientY - noCenterY;

        if (Math.hypot(dx, dy) >= ESCAPE_DISTANCE) return;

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

            if (!overlapsYes) {
                noButton.style.left = `${newX}px`;
                noButton.style.top = `${newY}px`;
                lastEscapeTime = now;
                return;
            }
        }
    });
});
