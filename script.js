// Sticky Navbar Shadow

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 25px rgba(0,0,0,.4)";

    } else {

        header.style.boxShadow = "none";

    }

});

// Smooth Fade-in

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});
/* Contact Form */

// ==========================
// EmailJS Contact Form
// ==========================

emailjs.init({
    publicKey: "XlBj9-V_sAqz-minY"
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const serviceID = "service_ebq7fjr";
        const templateID = "template_23of7fj";

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                alert("✅ Thank you! Your message has been sent successfully.");
                contactForm.reset();
            })
            .catch((error) => {
                console.error("EmailJS sendForm error:", error);
                alert("❌ Failed to send message. Please try again.");
            });

    });

}


/* Back To Top */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

function scrollToTopSmooth() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

topBtn.onclick = () => {

    scrollToTopSmooth();

};

window.onload = function () {
    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.style.opacity = "0";
    setTimeout(() => {
        loader.style.display = "none";
    }, 800);
};

