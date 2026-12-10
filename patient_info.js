document.getElementById("patientForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent form submission

    // Input values
    let name = document.getElementById("name").value.trim();
    let aadhaar = document.getElementById("aadhaar").value.trim();
    let contact = document.getElementById("contact").value.trim();
    let uhid = document.getElementById("uhid").value.trim();

    // Name validation (Only uppercase alphabets)
    let nameRegex = /^[A-Z\s]+$/;
    if (!nameRegex.test(name)) {
        alert("Name must contain only uppercase letters.");
        return;
    }

    // Aadhaar validation (12 digits)
    let aadhaarRegex = /^\d{12}$/;
    if (!aadhaarRegex.test(aadhaar)) {
        alert("Aadhaar number must be exactly 12 digits.");
        return;
    }

    // Contact validation (10 digits)
    let contactRegex = /^\d{10}$/;
    if (!contactRegex.test(contact)) {
        alert("Contact number must be exactly 10 digits.");
        return;
    }

    // UHID validation (Alphanumeric)
    let uhidRegex = /^[a-zA-Z0-9]+$/;
    if (!uhidRegex.test(uhid)) {
        alert("UHID must be alphanumeric.");
        return;
    }
    // If all validations pass, redirect to medical_info.html
    alert("Patient details saved successfully!");
    window.location.href = "medical_info.html";
});


