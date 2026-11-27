
document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.querySelector(".photo-gallery");

    if (!gallery) {
        console.error("Galeria de fotos não encontrada.");
        return;
    }

    const cards = Array.from(
        gallery.querySelectorAll(".gallery-card")
    );

    const dots = Array.from(
        gallery.querySelectorAll(".gallery-dot")
    );

    const prevButton = gallery.querySelector(".gallery-prev");
    const nextButton = gallery.querySelector(".gallery-next");

    if (!cards.length || !prevButton || !nextButton) {
        console.error("Elementos do carrossel não encontrados.");
        return;
    }

    let currentIndex = 0;

    function updateGallery() {

        const total = cards.length;

        cards.forEach((card, index) => {

            let position = index - currentIndex;

            // Ajusta a posição para criar o efeito circular
            if (position > Math.floor(total / 2)) {
                position -= total;
            }

            if (position < -Math.floor(total / 2)) {
                position += total;
            }

            card.classList.remove(
                "is-center",
                "is-left-1",
                "is-right-1",
                "is-left-2",
                "is-right-2",
                "is-hidden"
            );

            if (position === 0) {
                card.classList.add("is-center");
            } else if (position === -1) {
                card.classList.add("is-left-1");
            } else if (position === 1) {
                card.classList.add("is-right-1");
            } else if (position === -2) {
                card.classList.add("is-left-2");
            } else if (position === 2) {
                card.classList.add("is-right-2");
            } else {
                card.classList.add("is-hidden");
            }
        });

        // Atualiza os indicadores
        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "is-active",
                index === currentIndex
            );

            dot.setAttribute(
                "aria-current",
                index === currentIndex ? "true" : "false"
            );
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % cards.length;
        updateGallery();
    }

    function prevSlide() {
        currentIndex =
            (currentIndex - 1 + cards.length) % cards.length;

        updateGallery();
    }

    // Botões de navegação
    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);

    // Indicadores inferiores
    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {
            currentIndex = index;
            updateGallery();
        });
    });

    // Navegação pelo teclado
    gallery.addEventListener("keydown", (event) => {

        if (event.key === "ArrowRight") {
            nextSlide();
        }

        if (event.key === "ArrowLeft") {
            prevSlide();
        }
    });

    // Estado inicial
    updateGallery();

});
