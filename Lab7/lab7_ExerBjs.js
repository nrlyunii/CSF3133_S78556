
const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const readyMessage = document.getElementById("readyMessage");

function updateProgress() {

    let completed = 0;

    fields.forEach(field => {

        if (field.value.trim() !== "") {
            completed++;
        }

    });

    let percentage = completed * 25;

    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

fields.forEach(field => {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

/* Prevent form submission during testing */
document.getElementById("membershipForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    if(progressBar.style.width === "100%"){
        alert("Membership form submitted successfully!");
    }
});