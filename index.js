
document.documentElement.classList.add("js");

/* =====================================
   1. MENU MOBILE
===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const headerNav = document.querySelector(".header-nav");

if (menuToggle && headerNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen = headerNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && headerNav.classList.contains("active")) {

            headerNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

            menuToggle.focus();
        }

    });

    const navLinks = headerNav.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            headerNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");

        });

    });

}

/* =====================================
   2. ANIMATION DU HERO
===================================== */

const heroContent = document.querySelector(".hero-content");
const heroVisual = document.querySelector(".hero-visual");

function showHero() {

    if (heroContent) {
        heroContent.classList.add("hero-show");
    }

    if (heroVisual) {
        heroVisual.classList.add("hero-show");
    }

}

if (document.readyState === "complete") {
    showHero();
} else {
    window.addEventListener("load", showHero, { once: true });
}

/* =====================================
   3. EFFET MACHINE À ÉCRIRE
===================================== */

const heroJob = document.querySelector(".hero-job");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (heroJob) {

    const text = "Développeur Web Junior";

    if (reduceMotion) {

        heroJob.textContent = text;

    } else {

        let index = 0;

        heroJob.textContent = "";

        function typeWriter() {

            if (index < text.length) {

                heroJob.textContent += text.charAt(index);

                index++;

                setTimeout(typeWriter, 100);

            }

        }

        typeWriter();

    }

}

/* =====================================
   4. ANIMATION DES BOUTONS HERO
===================================== */

const heroButtons = document.querySelector(".hero-buttons");

if (heroButtons) {

    if (reduceMotion) {

        heroButtons.classList.add("buttons-show");

    } else {

        setTimeout(function () {

            heroButtons.classList.add("buttons-show");

        }, 2500);

    }

}

/* =====================================
   5. ANIMATION SECTION À PROPOS
===================================== */

const aboutImage = document.querySelector(".about-image");
const aboutTitle = document.querySelector(".about-title");

const aboutElements = [aboutImage, aboutTitle].filter(Boolean);

if (reduceMotion) {

    aboutElements.forEach(function (element) {
        element.classList.add("about-show");
    });

} else if ("IntersectionObserver" in window) {

    const aboutObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("about-show");

                    aboutObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    aboutElements.forEach(function (element) {

        aboutObserver.observe(element);

    });

} else {

    aboutElements.forEach(function (element) {

        element.classList.add("about-show");

    });

}






/* =====================================
   ANIMATION DES BARRES DE COMPÉTENCES
===================================== */

const skillsSection = document.querySelector(".skills");
const skillProgressBars = document.querySelectorAll(".skill-progress");

function animateSkills() {

    skillProgressBars.forEach(function (bar) {

        const progress = bar.getAttribute("data-progress");

        bar.style.width = progress + "%";

    });

}

if (skillsSection && skillProgressBars.length > 0) {

    if (reduceMotion) {

        animateSkills();

    } else if ("IntersectionObserver" in window) {

        const skillsObserver = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    animateSkills();

                    skillsObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.2
        });

        skillsObserver.observe(skillsSection);

    } else {

        animateSkills();

    }

}







/* =====================================
   FORMULAIRE DE CONTACT AVEC GMAIL
===================================== */

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#contactName").value.trim();
        const email = document.querySelector("#contactEmail").value.trim();
        const subject = document.querySelector("#contactSubject").value.trim();
        const message = document.querySelector("#contactMessage").value.trim();

        const mailBody = encodeURIComponent(
            "Nom : " + name + "\n" +
            "Email : " + email + "\n\n" +
            "Message :\n" + message
        );

        const gmailUrl =
            "https://mail.google.com/mail/?view=cm&fs=1" +
            "&to=diaootf@gmail.com" +
            "&su=" + encodeURIComponent(subject) +
            "&body=" + mailBody;

        window.open(gmailUrl, "_blank");

    });

}