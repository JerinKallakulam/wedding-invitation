document.addEventListener("DOMContentLoaded", () => {
    const openButton = document.getElementById("openButton");
    const invitationIntro = document.getElementById("invitationIntro");
    const viewInvitationButton = document.getElementById("viewInvitationButton");
    const weddingMusic = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");
    const whatsappShare = document.getElementById("whatsappShare");

    openButton.addEventListener("click", () => {
        document.getElementById("couple").scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
    });

    // Replace this placeholder with the real wedding date.
    const weddingDate = new Date("2027-01-11T10:00:00");

    const updateCountdown = () => {
        const remaining = Math.max(0, weddingDate - new Date());
        document.getElementById("days").textContent = String(Math.floor(remaining / 86400000)).padStart(3, "0");
        document.getElementById("hours").textContent = String(Math.floor((remaining / 3600000) % 24)).padStart(2, "0");
        document.getElementById("minutes").textContent = String(Math.floor((remaining / 60000) % 60)).padStart(2, "0");
        document.getElementById("seconds").textContent = String(Math.floor((remaining / 1000) % 60)).padStart(2, "0");
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);

    const rsvpForm = document.getElementById("rsvpForm");
    const guestCount = document.getElementById("guestCount");
    const decreaseGuests = document.getElementById("decreaseGuests");
    const increaseGuests = document.getElementById("increaseGuests");
    const responseMessage = document.getElementById("responseMessage");

    decreaseGuests.addEventListener("click", () => {
        guestCount.value = Math.max(1, Number(guestCount.value) - 1);
    });

    increaseGuests.addEventListener("click", () => {
        guestCount.value = Math.min(20, Number(guestCount.value) + 1);
    });

    rsvpForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const count = Number(guestCount.value);
        responseMessage.textContent = count === 1
            ? "Thank you! We look forward to celebrating with you! ♥"
            : `Thank you! We look forward to celebrating with you and ${count - 1} guest${count === 2 ? "" : "s"}! ♥`;
    });

    const shareText = encodeURIComponent(`Jerin & Nimmy — Wedding Invitation\n${window.location.href}`);
    whatsappShare.href = `https://wa.me/?text=${shareText}`;
    whatsappShare.target = "_blank";
    whatsappShare.rel = "noopener";

    musicButton.addEventListener("click", async () => {
        if (weddingMusic.paused) {
            try {
                await weddingMusic.play();
                musicButton.classList.add("is-playing");
                musicButton.setAttribute("aria-pressed", "true");
                musicButton.setAttribute("aria-label", "Pause music");
            } catch (error) {
                musicButton.setAttribute("aria-label", "Music unavailable: add music/wedding-song.mp3");
            }
        } else {
            weddingMusic.pause();
            musicButton.classList.remove("is-playing");
            musicButton.setAttribute("aria-pressed", "false");
            musicButton.setAttribute("aria-label", "Play music");
        }
    });

    viewInvitationButton.addEventListener("click", async () => {
        try {
            weddingMusic.muted = false;
            weddingMusic.volume = 0.7;
            await weddingMusic.play();
            musicButton.classList.add("is-playing");
            musicButton.setAttribute("aria-pressed", "true");
            musicButton.setAttribute("aria-label", "Pause music");
        } catch (error) {
            musicButton.setAttribute("aria-label", "Music unavailable: add music/wedding-song.mp3");
        }

        document.body.classList.remove("intro-open");
        invitationIntro.classList.add("is-opening");

        window.setTimeout(() => {
            invitationIntro.hidden = true;
            document.getElementById("cover").scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            });
        }, 650);
    });
});