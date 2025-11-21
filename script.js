document.getElementById("Form").addEventListener("submit", function (e) {
    e.preventDefault();

    // Clear previous messages
    const errors = document.querySelectorAll(".error");
    errors.forEach(el => el.textContent = "");
    const inputs = document.querySelectorAll("input, select");
    inputs.forEach(el => {
        el.classList.remove("error-border", "success-border");
    });
    document.querySelectorAll(".success").forEach(el => el.classList.remove("success"));

    let isValid = true;

    // Name validation
    const name = document.getElementById("inputName");
    if (name.value.trim() === "") {
        name.classList.add("error-border");
        name.nextElementSibling.textContent = "Name is required";
        isValid = false;
    } else {
        name.classList.add("success-border");
        name.nextElementSibling.textContent = "Looks good!";
        name.nextElementSibling.classList.add("success");
    }

    // Phone validation
    const phone = document.getElementById("inputPhoneNo");
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(phone.value.trim())) {
        phone.classList.add("error-border");
        phone.nextElementSibling.textContent = "Enter a valid 10-digit phone number";
        isValid = false;
    } else {
        phone.classList.add("success-border");
        phone.nextElementSibling.textContent = "Valid phone number!";
        phone.nextElementSibling.classList.add("success");
    }

    // Address validation
    const address = document.getElementById("inputAddress");
    if (address.value.trim() === "") {
        address.classList.add("error-border");
        address.nextElementSibling.textContent = "Address is required";
        isValid = false;
    } else {
        address.classList.add("success-border");
        address.nextElementSibling.textContent = "Address looks good!";
        address.nextElementSibling.classList.add("success");
    }

    // Package validation
    const packageSelect = document.getElementById("select");
    if (packageSelect.value === "") {
        packageSelect.classList.add("error-border");
        packageSelect.nextElementSibling.textContent = "Please select a package";
        isValid = false;
    } else {
        packageSelect.classList.add("success-border");
        packageSelect.nextElementSibling.textContent = "Package selected!";
        packageSelect.nextElementSibling.classList.add("success");
    }

    // Person count validation
    const personCount = document.getElementById("InputPersonCount");
    if (personCount.value.trim() === "" || parseInt(personCount.value) <= 0) {
        personCount.classList.add("error-border");
        personCount.nextElementSibling.textContent = "Enter a valid number of persons";
        isValid = false;
    } else {
        personCount.classList.add("success-border");
        personCount.nextElementSibling.textContent = "Valid count!";
        personCount.nextElementSibling.classList.add("success");
    }

    // Payment method validation
    const paymentOptions = document.getElementsByName("payment");
    let paymentSelected = false;
    for (let option of paymentOptions) {
        if (option.checked) {
            paymentSelected = true;
            break;
        }
    }
    const paymentError = paymentOptions[paymentOptions.length - 1].parentElement.nextElementSibling;
    if (!paymentSelected) {
        paymentError.textContent = "Please select a payment method";
        isValid = false;
    } else {
        paymentError.textContent = "Payment method selected!";
        paymentError.classList.add("success");
    }

    // Final submission
    if (isValid) {
        alert("🎉 Order submitted successfully!");
        this.reset();
        inputs.forEach(el => el.classList.remove("success-border"));
        document.querySelectorAll(".success").forEach(el => el.textContent = "");
        document.getElementById("totalAmount").value = "₹0"; // Reset total field
    }
});
