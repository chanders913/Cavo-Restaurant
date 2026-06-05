/* =====================================================
   CAVO RESTAURANT DUBAI
   Premium Website Script
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       STICKY HEADER
    ========================================== */

    const header = document.getElementById("header");

    function handleHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    handleHeader();
    window.addEventListener("scroll", handleHeader);

    /* ==========================================
       MOBILE MENU
    ========================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {

            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });

        });

    }

    /* ==========================================
       ACTIVE NAVIGATION
    ========================================== */

    const currentPage = window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (
            href === currentPage ||
            (currentPage === "" && href === "index.html")
        ) {
            link.style.color = "#d4af37";
        }

    });

    /* ==========================================
       SMOOTH SCROLL INTERNAL LINKS
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    /* ==========================================
       SCROLL REVEAL
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".fade-up, .feature-card, .menu-card, .gallery-item, .testimonial-card"
    );

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(entry.target);
                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(el => {

        if (!el.classList.contains("fade-up")) {
            el.classList.add("fade-up");
        }

        revealObserver.observe(el);

    });

    /* ==========================================
       MENU FILTERING
    ========================================== */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const menuCards =
        document.querySelectorAll(".menu-card");

    if (filterButtons.length) {

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                filterButtons.forEach(btn =>
                    btn.classList.remove("active")
                );

                button.classList.add("active");

                const filter =
                    button.dataset.filter;

                menuCards.forEach(card => {

                    if (
                        filter === "all" ||
                        card.classList.contains(filter)
                    ) {

                        card.style.display = "block";

                    } else {

                        card.style.display = "none";

                    }

                });

            });

        });

    }

    /* ==========================================
       GALLERY LIGHTBOX
    ========================================== */

    const galleryImages =
        document.querySelectorAll(".gallery-item img");

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImg =
        document.getElementById("lightbox-img");

    if (
        galleryImages.length &&
        lightbox &&
        lightboxImg
    ) {

        galleryImages.forEach(image => {

            image.addEventListener("click", () => {

                lightbox.style.display = "flex";
                lightboxImg.src = image.src;
                lightboxImg.alt = image.alt;

                document.body.style.overflow = "hidden";

            });

        });

        lightbox.addEventListener("click", () => {

            lightbox.style.display = "none";

            document.body.style.overflow = "";

        });

        document.addEventListener("keydown", e => {

            if (e.key === "Escape") {

                lightbox.style.display = "none";
                document.body.style.overflow = "";

            }

        });

    }

    /* ==========================================
       RESERVATION FORM
    ========================================== */

    const reservationForm =
        document.getElementById("reservationForm");

    const reservationSuccess =
        document.getElementById("reservationSuccess");

    if (reservationForm && reservationSuccess) {

        reservationForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();

                reservationSuccess.style.display =
                    "block";

                reservationForm.reset();

                reservationSuccess.scrollIntoView({
                    behavior: "smooth"
                });

            }
        );

    }

    /* ==========================================
       CONTACT FORM
    ========================================== */

    const contactForm =
        document.getElementById("contactForm");

    const contactSuccess =
        document.getElementById("contactSuccess");

    if (contactForm && contactSuccess) {

        contactForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();

                contactSuccess.style.display =
                    "block";

                contactForm.reset();

                contactSuccess.scrollIntoView({
                    behavior: "smooth"
                });

            }
        );

    }

    /* ==========================================
       NEWSLETTER
    ========================================== */

    const newsletterForm =
        document.querySelector(".newsletter form");

    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();

                const email =
                    newsletterForm.querySelector(
                        "input[type='email']"
                    );

                if (!email.value.trim()) return;

                alert(
                    "Thank you for subscribing to the CAVO Insider Club."
                );

                newsletterForm.reset();

            }
        );

    }

    /* ==========================================
       CTA BUTTON MICRO INTERACTIONS
    ========================================== */

    const buttons =
        document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform =
                "translateY(-4px) scale(1.02)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform =
                "translateY(0) scale(1)";

        });

    });

    /* ==========================================
       IMAGE FADE-IN
    ========================================== */

    const lazyImages =
        document.querySelectorAll("img");

    const imageObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const img = entry.target;

                    img.style.opacity = "1";

                    imageObserver.unobserve(img);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    lazyImages.forEach(img => {

        img.style.opacity = "0";
        img.style.transition = "opacity .8s ease";

        if (img.complete) {

            img.style.opacity = "1";

        } else {

            imageObserver.observe(img);

        }

    });

    /* ==========================================
       PARALLAX HERO EFFECT
    ========================================== */

    const hero =
        document.querySelector(".hero");

    if (hero) {

        window.addEventListener("scroll", () => {

            const offset =
                window.pageYOffset;

            hero.style.backgroundPositionY =
                offset * 0.4 + "px";

        });

    }

    /* ==========================================
       CURRENT YEAR
    ========================================== */

    document.querySelectorAll(
        ".current-year"
    ).forEach(el => {

        el.textContent =
            new Date().getFullYear();

    });

});