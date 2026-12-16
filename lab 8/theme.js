document.getElementById("footerYear").innerHTML =
"&copy; " + new Date().getFullYear() +
" Pantai Permai Resort";

const forms = document.querySelectorAll(".needs-validation");

Array.from(forms).forEach(form => {
    form.addEventListener("submit", event => {

        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            event.preventDefault();

            const alertBox = document.createElement("div");

            alertBox.className =
            "alert alert-success mt-3";

            alertBox.innerText =
            "Booking enquiry submitted successfully!";

            form.appendChild(alertBox);
        }

        form.classList.add("was-validated");
    });
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        let menu =
        document.querySelector(".navbar-collapse");

        if (menu.classList.contains("show")) {
            new bootstrap.Collapse(menu).hide();
        }
    });
});