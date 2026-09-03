const projectCards = document.querySelectorAll(".project-card");

console.log("3D Project Cards:", projectCards.length);

projectCards.forEach((card) => {

    let targetRotateX = 0;
    let targetRotateY = 0;

    let currentRotateX = 0;
    let currentRotateY = 0;

    let targetScale = 1;
    let currentScale = 1;

    /* ========================================
       MOUSE MOVEMENT
    ======================================== */

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        /*
         * Convert mouse position into
         * -1 → 1
         */

        const normalizedX =
            (mouseX - centerX) / centerX;

        const normalizedY =
            (mouseY - centerY) / centerY;

        /*
         * Calculate target rotation
         */

        targetRotateY = normalizedX * 22;

        targetRotateX = normalizedY * -22;

        /*
         * Slightly enlarge card
         */

        targetScale = 1.06;

        /*
         * Move the card's light
         */

        card.style.setProperty(
            "--mouse-x",
            `${mouseX}px`
        );

        card.style.setProperty(
            "--mouse-y",
            `${mouseY}px`
        );

    });

    /* ========================================
       MOUSE LEAVES
    ======================================== */

    card.addEventListener("mouseleave", () => {

        targetRotateX = 0;
        targetRotateY = 0;

        targetScale = 1;

        card.style.setProperty(
            "--mouse-x",
            "50%"
        );

        card.style.setProperty(
            "--mouse-y",
            "50%"
        );

    });

    /* ========================================
       SMOOTH ANIMATION
    ======================================== */

    function animateCard() {

        /*
         * Smoothly move current rotation
         * toward mouse position.
         */

        currentRotateX +=
            (targetRotateX - currentRotateX) * 0.12;

        currentRotateY +=
            (targetRotateY - currentRotateY) * 0.12;

        currentScale +=
            (targetScale - currentScale) * 0.12;

        /*
         * Apply 3D transformation
         */

        card.style.transform = `
            perspective(700px)
            rotateX(${currentRotateX}deg)
            rotateY(${currentRotateY}deg)
            scale(${currentScale})
        `;

        requestAnimationFrame(animateCard);

    }

    animateCard();

});