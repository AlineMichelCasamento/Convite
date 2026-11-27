document.addEventListener("DOMContentLoaded", () => {
    const openButton = document.getElementById("open-invitation");
    const cover = document.getElementById("invitation-cover");
    const invitation = document.getElementById("invitation-content");

    if (!openButton || !cover || !invitation) {
        console.error("Elementos da abertura do convite não encontrados.");
        return;
    }

    // FLORES ANIMADAS
    const flowerContainer = document.createElement("div");
    flowerContainer.classList.add("falling-flowers");

    const flowers = ["✿", "❀", "✾", "❁"];

    for (let i = 0; i < 22; i++) {
        const flower = document.createElement("span");

        flower.classList.add("falling-flower");
        flower.textContent = flowers[i % flowers.length];

        flower.style.left = `${Math.random() * 100}%`;
        flower.style.fontSize = `${10 + Math.random() * 13}px`;
        flower.style.animationDuration = `${7 + Math.random() * 9}s`;
        flower.style.animationDelay = `${Math.random() * -15}s`;

        flowerContainer.appendChild(flower);
    }

    cover.prepend(flowerContainer);

    // ABERTURA DO CONVITE
    openButton.addEventListener("click", () => {

        if (cover.classList.contains("is-opening")) return;

        invitation.inert = false;

        document.body.classList.add("invitation-open");
        cover.classList.add("is-opening");

        // Revela as seções conforme entram na tela
        const sections = invitation.querySelectorAll(":scope > section");

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15
            });

            sections.forEach((section) => {
                observer.observe(section);
            });

        } else {
            sections.forEach((section) => {
                section.classList.add("is-visible");
            });
        }

        // Remove a capa após a animação
        setTimeout(() => {
            cover.remove();
        }, 1200);

    });
});



/* =========================
   CONTAGEM REGRESSIVA
========================= */

function updateReceptionCountdown() {

    const weddingDate = new Date(2027, 4, 15, 14, 0, 0).getTime();
    const now = Date.now();
    const difference = weddingDate - now;

    const daysElement = document.getElementById("countdown-days");
    const hoursElement = document.getElementById("countdown-hours");
    const minutesElement = document.getElementById("countdown-minutes");
    const secondsElement = document.getElementById("countdown-seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (difference <= 0) {
        daysElement.textContent = "0";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysElement.textContent = days;
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateReceptionCountdown();
setInterval(updateReceptionCountdown, 1000);
