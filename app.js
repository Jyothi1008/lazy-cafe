/* =========================================
   THE LAZY CAFE
   JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

function toggleMenu() {

    const nav = document.querySelector("nav");

    nav.classList.toggle("mobile");

}


/* Close mobile menu when clicking a link */

document.querySelectorAll("nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.querySelector("nav").classList.remove("mobile");

    });

});


/* =========================================
   MENU FILTER
========================================= */

function filterMenu(category) {

    const cards = document.querySelectorAll(".menu-card");

    const buttons = document.querySelectorAll(".filter");


    /* Change active button */

    buttons.forEach(function(button) {

        button.classList.remove("active");

    });


    event.target.classList.add("active");


    /* Show / hide cards */

    cards.forEach(function(card) {

        const cardCategory =
            card.getAttribute("data-category");


        if (
            category === "all" ||
            cardCategory === category
        ) {

            card.style.display = "block";

            card.style.animation =
                "cardAppear 0.5s ease";

        } else {

            card.style.display = "none";

        }

    });

}


/* =========================================
   BOOKING POPUP
========================================= */

function openBooking() {

    const modal =
        document.getElementById("bookingModal");

    modal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/* =========================================
   CLOSE BOOKING POPUP
========================================= */

function closeBooking() {

    const modal =
        document.getElementById("bookingModal");

    modal.classList.remove("show");

    document.body.style.overflow = "";

}


/* Close popup by clicking outside */

document
    .getElementById("bookingModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeBooking();

        }

    });


/* Close popup with ESC key */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeBooking();

    }

});


/* =========================================
   BOOKING FORM
========================================= */

document
    .getElementById("bookingForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        /* Get user name */

        const name =
            this.querySelector("input[type='text']").value;


        closeBooking();


        /* Show message */

        showMessage(
            "Thank you " +
            name +
            " ♥ Your table request has been received!"
        );


        /* Clear form */

        this.reset();

    });


/* =========================================
   TOAST MESSAGE
========================================= */

function showMessage(message) {

    const toast =
        document.createElement("div");


    toast.innerText = message;


    toast.style.position = "fixed";

    toast.style.bottom = "30px";

    toast.style.left = "50%";

    toast.style.transform =
        "translateX(-50%)";

    toast.style.background =
        "#2b1b16";

    toast.style.color =
        "white";

    toast.style.padding =
        "14px 22px";

    toast.style.borderRadius =
        "50px";

    toast.style.fontSize =
        "13px";

    toast.style.zIndex =
        "9999";

    toast.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.2)";


    document.body.appendChild(toast);


    setTimeout(function() {

        toast.style.opacity = "0";

        toast.style.transition =
            "0.5s";

    }, 2500);


    setTimeout(function() {

        toast.remove();

    }, 3100);

}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const observer =
    new IntersectionObserver(

        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


/* Elements that should animate */

document
    .querySelectorAll(
        ".about, .menu-card, .gallery-item, .visit-box"
    )
    .forEach(function(element) {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(35px)";

        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

        observer.observe(element);

    });


/* =========================================
   COFFEE BEAN MOUSE PARALLAX
========================================= */

document.addEventListener("mousemove", function(event) {

    const beans =
        document.querySelectorAll(".floating-bean");


    const x =
        (event.clientX / window.innerWidth - 0.5) * 15;

    const y =
        (event.clientY / window.innerHeight - 0.5) * 15;


    beans.forEach(function(bean, index) {

        const speed =
            (index + 1) * 0.5;


        bean.style.transform =
            `translate(${x * speed}px, ${y * speed}px)`;

    });

});


/* =========================================
   SMOOTH NAVIGATION
========================================= */

document.querySelectorAll("a[href^='#']").forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target =
            document.querySelector(
                this.getAttribute("href")
            );


        if (target) {

            event.preventDefault();


            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =========================================
   LOGO HOVER EFFECT
========================================= */

const logo =
    document.querySelector(".logo-circle");

if (logo) {

    logo.addEventListener("mouseenter", function() {

        this.style.transform =
            "scale(1.05) rotate(3deg)";

    });


    logo.addEventListener("mouseleave", function() {

        this.style.transform =
            "scale(1) rotate(0deg)";

    });

}


/* =========================================
   WELCOME MESSAGE
========================================= */

console.log(
    "☕ Welcome to The Lazy Cafe!"
);

console.log(
    "Good coffee. Slow moments. 🤎"
);