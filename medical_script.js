function togglePatientForm() {
    const patientType = document.getElementById("patientType").value;
    document.getElementById("outpatient-form").style.display = patientType === "outpatient" ? "block" : "none";
    document.getElementById("inpatient-form").style.display = patientType === "inpatient" ? "block" : "none";
}

function toggleSurgeryDetails() {
    const surgeryRequired = document.getElementById("surgery-required").value;
    document.getElementById("surgery-details").style.display = 
        surgeryRequired.toLowerCase() === "yes" ? "block" : "none";
}

function submitOutpatient() {
    const name = document.getElementById("out-name").value.trim();
    const aadhaar = document.getElementById("out-aadhaar").value.trim();
    const uhid = document.getElementById("out-uhid").value.trim();
    const appt = document.getElementById("out-appt").value;
    const concerns = document.getElementById("out-concerns").value.trim();
    const diagnosis = document.getElementById("out-diagnosis").value.trim();
    const treatment = document.getElementById("out-treatment").value.trim();
    const meds = document.getElementById("out-meds").value.trim();
    const review = document.getElementById("out-review").value;

    if (!name || !aadhaar || !uhid || !appt || !concerns || !diagnosis || !treatment || !meds || !review) {
        alert("All fields are required.");
        return;
    }

    alert("Out-Patient data submitted successfully!");
    window.location.href = "confirmation.html";
}






function submitInpatient() {
    const name = document.getElementById("in-name").value.trim();
    const aadhaarNo = document.getElementById("in-aadhaar").value.trim();  // Fixed variable name
    const doc = document.getElementById("in-doc").value.trim();
    const admit = document.getElementById("in-admit").value;
    const room = document.getElementById("in-room").value.trim();
    const bed = document.getElementById("in-bed").value.trim();
    const diagnosis = document.getElementById("in-diagnosis").value.trim();
    const treatment = document.getElementById("in-treatment").value.trim();
    const surgery = document.getElementById("surgery-required").value;
    const surgeryDetails = document.getElementById("in-surgery").value.trim();
    const meds = document.getElementById("in-meds").value.trim();
    const review = document.getElementById("in-review").value;
    const discharge = document.getElementById("in-discharge").value;

    if (!name || !aadhaarNo || !doc || !admit || !room || !bed || !diagnosis || !treatment || !meds || !review || !discharge) {
        alert("All fields are required.");
        return;
    }

    if (surgery.toLowerCase() === "yes" && !surgeryDetails) {
        alert("Please provide surgery details.");
        return;
    }

    alert("In-Patient data submitted successfully!");
    window.location.href = "confirmation.html";

}


