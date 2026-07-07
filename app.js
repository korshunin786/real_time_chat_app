const steps = document.querySelectorAll(".step");

const progressBar =
document.getElementById("progressBar");

const nextBtn =
document.getElementById("nextBtn");

const prevBtn =
document.getElementById("prevBtn");

let currentStep = 0;

/* Load Saved Data */

window.addEventListener("DOMContentLoaded", () => {

    loadData();

    showStep(currentStep);
});

/* Buttons */

nextBtn.addEventListener("click", () => {

    if (!validateStep()) return;

    saveData();

    if (currentStep < steps.length - 1) {

        currentStep++;

        showStep(currentStep);
    }
});

prevBtn.addEventListener("click", () => {

    if (currentStep > 0) {

        currentStep--;

        showStep(currentStep);
    }
});

/* Show Step */

function showStep(index) {

    steps.forEach(step =>
        step.classList.add("hidden")
    );

    steps[index].classList.remove("hidden");

    progressBar.style.width =
        ((index + 1) / steps.length) * 100 + "%";

    prevBtn.classList.toggle(
        "hidden",
        index === 0
    );

    if (index === steps.length - 1) {

        nextBtn.textContent =
            "Submit";

        displaySummary();
    }
    else {

        nextBtn.textContent =
            "Next";
    }

    if (
        index === steps.length - 1 &&
        nextBtn.textContent === "Submit"
    ) {

        nextBtn.onclick = submitForm;
    }
}

/* Validation */

function validateStep() {

    const currentInputs =
        steps[currentStep].querySelectorAll(
            "input"
        );

    for (let input of currentInputs) {

        if (
            input.value.trim() === ""
        ) {

            alert(
                `${input.placeholder} is required`
            );

            return false;
        }
    }

    return true;
}

/* Summary */

function displaySummary() {

    document.getElementById(
        "summary"
    ).innerHTML = `
        <p><strong>Name:</strong> ${name.value}</p>
        <p><strong>Email:</strong> ${email.value}</p>
        <p><strong>Phone:</strong> ${phone.value}</p>
        <p><strong>City:</strong> ${city.value}</p>
        <p><strong>Username:</strong> ${username.value}</p>
    `;
}

/* Submit */

function submitForm() {

    alert(
        "Form submitted successfully!"
    );

    localStorage.removeItem(
        "formData"
    );

    location.reload();
}

/* Auto Save */

function saveData() {

    const data = {

        name: name.value,
        email: email.value,
        phone: phone.value,
        city: city.value,
        username: username.value,
        password: password.value
    };

    localStorage.setItem(
        "formData",
        JSON.stringify(data)
    );
}

/* Load Saved Data */

function loadData() {

    const saved =
        JSON.parse(
            localStorage.getItem("formData")
        );

    if (!saved) return;

    name.value =
        saved.name || "";

    email.value =
        saved.email || "";

    phone.value =
        saved.phone || "";

    city.value =
        saved.city || "";

    username.value =
        saved.username || "";

    password.value =
        saved.password || "";
}

/* Real-Time Autosave */

document
.querySelectorAll("input")
.forEach(input => {

    input.addEventListener(
        "input",
        saveData
    );
});