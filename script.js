
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    menuBtn.textContent = navbar.classList.contains("active") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// Department Search
const searchInput = document.getElementById("departmentSearch");
const departments = document.querySelectorAll(".department");

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    departments.forEach(department => {
        const departmentName = department.textContent.toLowerCase();

        department.style.display =
            departmentName.includes(searchValue) ? "block" : "none";
    });
});

// Department Details Popup
const modal = document.getElementById("detailsModal");
const modalTitle = document.getElementById("modalTitle");
const modalInfo = document.getElementById("modalInfo");

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        modalTitle.textContent = button.dataset.title;
        modalInfo.textContent = button.dataset.info;
        modal.classList.add("show");
    });
});

// Close Popup
document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you, " + name + "! Your demo enquiry has been submitted.";

    contactForm.reset();
});
