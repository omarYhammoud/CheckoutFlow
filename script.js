const cardInput = document.getElementById("cardNumber");

cardInput.addEventListener("input", function () {

    let value = this.value.replace(/\D/g, "");

    value = value.substring(0, 16);

    const groups = value.match(/.{1,4}/g);

    this.value = groups ? groups.join(" ") : "";
});

const expiryInput = document.getElementById("expiry");

expiryInput.addEventListener("input", function () {

    let value = this.value.replace(/\D/g, "");

    if (value.length >= 3) {
        value = value.slice(0, 2) + "/" + value.slice(2);
    }

    this.value = value;
});



document
.getElementById("paymentForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    const valid =
        validateName() &&
        validateEmail() &&
        validatePhone() && 
        validateZip() &&
        validateCard() &&
        validateExpiry() &&
        validateCVV() ;

    if (!valid) {
    return;
}

setLoading(true);

setTimeout(() => {

    setLoading(false);

    const paymentSucceeded =
        Math.random() > 0.5;

    showPaymentResult(paymentSucceeded);

}, 2000);
});

function validateName() {

    const fullName =
        document.getElementById("fullName");

    const error =
        fullName.parentElement.querySelector(".error");

    error.textContent = "";

    if (fullName.value.trim() === "") {

        error.textContent =
            "Please enter your name";

        return false;
    }

    return true;
}

function validateEmail() {

    const email =
        document.getElementById("email");

    const error =
        email.parentElement.querySelector(".error");

    error.textContent = "";

    if (email.value.trim() === "") {

        error.textContent =
            "Please enter your email";

        return false;
    }

    if (!email.value.includes("@")) {

        error.textContent =
            "Please enter a valid email";

        return false;
    }

    return true;
}

function validatePhone() {

    const phone =
        document.getElementById("phone");

    const error =
        phone.parentElement.querySelector(".error");

    error.textContent = "";

    const digits =
        phone.value.replace(/\D/g, "");

    if (digits.length === 0) {

        error.textContent =
            "Please enter your phone number";

        return false;
    }

    if (digits.length < 8) {

        error.textContent =
            "Phone number must contain at least 8 digits";

        return false;
    }

    return true;
}

function validateZip() {

    const zip =
        document.getElementById("zip");

    const error =
        zip.parentElement.querySelector(".error");

    error.textContent = "";

    if (zip.value.trim() === "") {

        error.textContent =
            "Please enter your ZIP code";

        return false;
    }

    if (zip.value.length !== 5) {

        error.textContent =
            "ZIP code must be 5 digits";

        return false;
    }

    return true;
}

function validateCard() {

    const card =
        document.getElementById("cardNumber");

    const error =
        card.parentElement.querySelector(".error");

    error.textContent = "";

    const digits =
        card.value.replace(/\s/g, "");

    if (digits === "") {

        error.textContent =
            "Please enter your card number";

        return false;
    }

    if (digits.length !== 16) {

        error.textContent =
            "Card number must be 16 digits";

        return false;
    }

    return true;
}

function validateExpiry() {

    const expiry =
        document.getElementById("expiry");

    const error =
        expiry.parentElement.querySelector(".error");

    error.textContent = "";

    const value = expiry.value.trim();

    if (value === "") {

        error.textContent =
            "Please enter an expiry date";

        return false;
    }

    if (!value.includes("/")) {

        error.textContent =
            "Use MM/YY format";

        return false;
    }

    return true;
}

function validateCVV() {

    const cvv =
        document.getElementById("cvv");

    const error =
        cvv.parentElement.querySelector(".error");

    error.textContent = "";

    if (cvv.value.trim() === "") {

        error.textContent =
            "Please enter your CVV";

        return false;
    }

    if (cvv.value.length < 3) {

        error.textContent =
            "CVV must be at least 3 digits";

        return false;
    }

    return true;
}

function setLoading(isLoading) {

    const button =
        document.getElementById("submitBtn");

    if (!button) return;

    if (isLoading) {

        button.disabled = true;

        button.textContent =
            "Processing Payment...";
    }

    else {

        button.disabled = false;

        button.textContent =
            "Pay and Upgrade";
    }
}

const billingRadios =
    document.querySelectorAll('input[name="billing"]');

const price =
    document.getElementById("price");

const billingText =
    document.getElementById("billingText");


const subtotal =
    document.getElementById("subtotal");

const taxes =
    document.getElementById("taxes");

const total =
    document.getElementById("total");

function updateBillingUI(value) {

    if (value === "monthly") {

        price.textContent = "$18";

        billingText.textContent =
            "per user / per month";

        subtotal.textContent = "$18";

        taxes.textContent = "$1.80";

        total.textContent = "$19.80";
    }

    if (value === "annual") {

        price.textContent = "$15";

        billingText.textContent =
            "per user / per month";

        subtotal.textContent = "$180";

        taxes.textContent = "$18";

        total.textContent = "$198";
    }
}

billingRadios.forEach(radio => {

    radio.addEventListener("change", (e) => {

        updateBillingUI(e.target.value);
    });
});

// can't figure  out how to change on the left side 

price.textContent
billingText.textContent

function showPaymentResult(success) {

    const modal =
        document.getElementById("paymentModal");

    const successState =
        document.getElementById("successState");

    const failureState =
        document.getElementById("failureState");

    modal.style.display = "flex";

    if (success) {

        successState.classList.remove("hidden");
        failureState.classList.add("hidden");

    } else {

        failureState.classList.remove("hidden");
        successState.classList.add("hidden");
    }
}

function closeModal() {

    const modal =
        document.getElementById("paymentModal");

    modal.style.display = "none";
}