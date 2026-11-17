
/* ==========================================
   PYTHON DATA ANALYST PORTFOLIO
   JAVASCRIPT FUNCTIONALITY
========================================== */


/* 1. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // Open and close mobile menu
    menuToggle.addEventListener("click", function () {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        navLinks.classList.toggle("open");

    });


    // Close menu after clicking a navigation link
    const navigationLinks =
        document.querySelectorAll(".nav-link");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        const clickedInsideMenu =
            navLinks.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


/* 2. ACTIVE NAVIGATION LINK */

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-link");

const activeSectionObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navItems.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + currentId
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        root: null,
        threshold: 0.25
    }

);

sections.forEach(function (section) {

    activeSectionObserver.observe(section);

});


/* 3. SCROLL REVEAL ANIMATIONS */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


/* 4. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* 5. CONTACT FORM VALIDATION */

const contactForm =
    document.getElementById("contactForm");

const formHint =
    document.getElementById("formHint");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Stop normal form submission
        event.preventDefault();

        // Get form values
        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();


        // Check empty fields
        if (!name || !email || !subject || !message) {

            showMessage(
                "Please fill in all the fields.",
                "error"
            );

            return;

        }


        // Validate email format
        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            showMessage(
                "Please enter a valid email address.",
                "error"
            );

            return;

        }


        // Create email content
        const recipient = "your.email@example.com";

        const emailSubject =
            encodeURIComponent(subject);

        const emailBody =
            encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );


        // Open the visitor's email application
        const mailtoLink =
            "mailto:" + recipient +
            "?subject=" + emailSubject +
            "&body=" + emailBody;


        // Display confirmation message
        showMessage(
            "Opening your email application...",
            "success"
        );


        // Open email application
        window.location.href = mailtoLink;

    });

}


/* 6. FORM MESSAGE FUNCTION */

function showMessage(message, type) {

    if (!formHint) return;

    formHint.textContent = message;

    if (type === "success") {

        formHint.style.color = "#8be0c1";

    } else {

        formHint.style.color = "#ff8585";

    }

}


/* 7. RESET FORM AFTER SUCCESSFUL EMAIL OPENING
   The form is not reset automatically because
   the visitor may need to edit their message.
*/


/* 8. SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(

    function (anchor) {

        anchor.addEventListener("click", function (event) {

            const targetId =
                anchor.getAttribute("href");

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",
                    block: "start"

                });

            }

        });

    }

);


/* ==========================================
   END OF PORTFOLIO JAVASCRIPT
========================================== */
