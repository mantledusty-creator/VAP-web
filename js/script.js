console.log("External script.js is connected!");
const evaluateButton = document.getElementById("evaluatePathway");
const resetButton = document.getElementById("resetPathway");
const resultBox = document.getElementById("pathwayResult");
if (evaluateButton && resetButton && resultBox) {

evaluateButton.addEventListener("click", function () {

    const imaging = document.getElementById("imagingCriteria").value;
    const laboratory = document.getElementById("labEvidence").value;
    const immunocompromised = document.getElementById("immunocompromised").value;

    const systemic = document.querySelectorAll(
        'input[name="systemic"]:checked'
    ).length;

    const respiratory = document.querySelectorAll(
        'input[name="respiratory"]:checked'
    ).length;

    if (!imaging || !laboratory || !immunocompromised) {
        resultBox.innerHTML = `
            <h3>Incomplete Assessment</h3>
            <p>Please complete all required selections.</p>
        `;
        return;
    }

    if (imaging === "no") {
        resultBox.innerHTML = `
            <h3>Imaging Requirement Not Met</h3>
            <p>The entered findings do not meet the imaging requirement
            for this screening pathway.</p>
            <p>This does not rule out clinical pneumonia.</p>
        `;
        return;
    }

    if (immunocompromised === "yes" || immunocompromised === "unknown") {
        resultBox.innerHTML = `
            <h3>Additional Review Required</h3>
            <p>The patient is immunocompromised or their status is unknown.
            Review the separate PNU3 criteria and applicable footnotes.</p>
            <p>Do not use this simplified screening result to exclude PNU3.</p>
        `;
        return;
    }

    if (systemic < 1) {
        resultBox.innerHTML = `
            <h3>Criteria Not Met in This Screening</h3>
            <p>No qualifying systemic sign was selected.</p>
            <p>Review the complete CDC/NHSN criteria and documentation.</p>
        `;
        return;
    }

    if (respiratory >= 2) {
        resultBox.innerHTML = `
            <h3>Potential PNU1 Criteria</h3>
            <p>The selected findings meet the simplified count
            for the PNU1 clinical signs and symptoms section.</p>
            <p>Verify all definitions, timing requirements,
            imaging details, and footnotes in the CDC/NHSN manual.</p>
        `;
        return;
    }

    if (respiratory >= 1 && laboratory === "yes") {
        resultBox.innerHTML = `
            <h3>Potential PNU2 Criteria</h3>
            <p>The selected findings meet the simplified count
            for PNU2 signs and symptoms and indicate laboratory
            evidence has been documented.</p>
            <p>Verify that the exact laboratory criterion is eligible
            under the CDC/NHSN tables and footnotes.</p>
        `;
        return;
    }

    if (respiratory >= 1 && laboratory === "unknown") {
        resultBox.innerHTML = `
            <h3>Further Laboratory Review Required</h3>
            <p>The clinical findings were selected, but qualifying
            PNU2 laboratory evidence has not been confirmed.</p>
        `;
        return;
    }

    resultBox.innerHTML = `
        <h3>Criteria Not Met in This Screening</h3>
        <p>The selected findings do not meet the simplified
        PNU1 or PNU2 screening counts.</p>
        <p>Review the complete surveillance criteria and footnotes.</p>
    `;
});

resetButton.addEventListener("click", function () {

    document.getElementById("interactive-pathway").querySelectorAll(
        "input[type='checkbox']"
    ).forEach(input => input.checked = false);

    document.getElementById("imagingCriteria").value = "";
    document.getElementById("labEvidence").value = "";
    document.getElementById("immunocompromised").value = "";

    resultBox.innerHTML = `
        <h3>Screening Result</h3>
        <p>Complete the fields and select Evaluate Screening.</p>
    `;
});

}

const pediatricAge = document.getElementById("pediatricAge");
const infantCriteria = document.getElementById("infantCriteria");
const childCriteria = document.getElementById("childCriteria");

const evaluatePediatric = document.getElementById("evaluatePediatric");
const resetPediatric = document.getElementById("resetPediatric");
const pediatricResult = document.getElementById("pediatricResult");
if (
    pediatricAge &&
    infantCriteria &&
    childCriteria &&
    evaluatePediatric &&
    resetPediatric &&
    pediatricResult
) {

// Display the correct age-specific criteria
pediatricAge.addEventListener("change", function () {

    infantCriteria.hidden = pediatricAge.value !== "infant";
    childCriteria.hidden = pediatricAge.value !== "child";

    document.querySelectorAll(
        'input[name="infant"], input[name="child"]'
    ).forEach(input => input.checked = false);

    pediatricResult.innerHTML = `
        <h3>Screening Result</h3>
        <p>Complete the criteria for the selected age group.</p>
    `;
});

// Evaluate pediatric screening
evaluatePediatric.addEventListener("click", function () {

    const age = pediatricAge.value;
    const imaging = document.getElementById("pediatricImaging").value;

    if (!age || !imaging) {
        pediatricResult.innerHTML = `
            <h3>Incomplete Assessment</h3>
            <p>Please select the age group and imaging result.</p>
        `;
        return;
    }

    if (imaging === "unknown") {
        pediatricResult.innerHTML = `
            <h3>Further Review Required</h3>
            <p>Imaging evidence has not yet been reviewed.</p>
        `;
        return;
    }

    if (imaging === "no") {
        pediatricResult.innerHTML = `
            <h3>Imaging Requirement Not Met</h3>
            <p>The entered findings do not meet the imaging
            requirement in this pathway.</p>
        `;
        return;
    }

    if (age === "infant") {

        const gasExchange = document.querySelector(
            'input[name="infant"][value="gas"]'
        ).checked;

        const otherCriteria = document.querySelectorAll(
            'input[name="infant"]:checked:not([value="gas"])'
        ).length;

        if (gasExchange && otherCriteria >= 3) {
            pediatricResult.innerHTML = `
                <h3>Potential PNU1 Criteria Met</h3>
                <p>Worsening gas exchange and at least three
                separate infant criteria were selected.</p>
                <p>Verify the complete CDC/NHSN definitions,
                imaging requirements, and footnotes.</p>
            `;
        } else {
            pediatricResult.innerHTML = `
                <h3>Criteria Not Met in This Screening</h3>
                <p>Infant criteria require worsening gas exchange
                AND at least three additional findings from
                separate bullets.</p>
            `;
        }
    }

    if (age === "child") {

        const selectedCriteria = document.querySelectorAll(
            'input[name="child"]:checked'
        ).length;

        if (selectedCriteria >= 3) {
            pediatricResult.innerHTML = `
                <h3>Potential PNU1 Criteria Met</h3>
                <p>At least three separate child criteria
                were selected.</p>
                <p>Verify the complete CDC/NHSN definitions,
                imaging requirements, and footnotes.</p>
            `;
        } else {
            pediatricResult.innerHTML = `
                <h3>Criteria Not Met in This Screening</h3>
                <p>Child criteria require at least three
                findings from separate bullets.</p>
            `;
        }
    }

});

// Reset pediatric form
resetPediatric.addEventListener("click", function () {

    pediatricAge.value = "";
    document.getElementById("pediatricImaging").value = "";

    document.querySelectorAll(
        'input[name="infant"], input[name="child"]'
    ).forEach(input => input.checked = false);

    infantCriteria.hidden = true;
    childCriteria.hidden = true;

    pediatricResult.innerHTML = `
        <h3>Screening Result</h3>
        <p>Select the patient's age group to begin.</p>
    `;
});

}

// =================================
// PATIENT INFORMATION STORAGE
// =================================

const patientForm = document.getElementById("patientForm");

if (patientForm) {

    patientForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get patient information
        const patient = {
            patientId: "VAP-" + Date.now(),
            patientName: document.getElementById("patientName").value,
            age: document.getElementById("age").value,
            sex: document.getElementById("sex").value,
            admissionDate: document.getElementById("admissionDate").value,
            unit: document.getElementById("unit").value,

            // Mechanical ventilation information
            intubationDate: document.getElementById("intubationDate").value,
            ventStart: document.getElementById("ventStart").value,
            airway: document.getElementById("airway").value,
            ventMode: document.getElementById("ventMode").value,
            ventReason: document.getElementById("ventReason").value,

            // Related records
            assessment: {},
            diagnostics: {}
        };

        // Get existing patient records
        let patients = JSON.parse(localStorage.getItem("vapPatients")) || [];

        // Add new patient
        patients.push(patient);

        // Save records in browser
        localStorage.setItem("vapPatients", JSON.stringify(patients));

        // Save current patient ID
        localStorage.setItem("currentPatientId", patient.patientId);

        alert("Patient information successfully saved!");

        console.log("Saved patient:", patient);
    });

}


// =================================
// ASSESSMENT RECORD STORAGE
// =================================

const assessmentForm = document.getElementById("assessmentForm");

if (assessmentForm) {

    assessmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get the currently selected patient
        const currentPatientId = localStorage.getItem("currentPatientId");

        if (!currentPatientId) {
            alert("No patient selected. Please save patient information first.");
            return;
        }

        // Retrieve saved patient records
        let patients = JSON.parse(localStorage.getItem("vapPatients")) || [];

        // Find the current patient
        const patientIndex = patients.findIndex(
            patient => patient.patientId === currentPatientId
        );

        if (patientIndex === -1) {
            alert("Patient record not found. Please save patient information again.");
            return;
        }

        // Collect checked clinical findings
        const findings = Array.from(
            document.querySelectorAll('input[name="findings"]:checked')
        ).map(input => input.value);

        // Collect assessment information
        const assessment = {
            dateRecorded: new Date().toISOString(),

            // Vital signs
            temperature: document.getElementById("temperature").value,
            systolic: document.getElementById("systolic").value,
diastolic: document.getElementById("diastolic").value,
            heartRate: document.getElementById("heartRate").value,
            respiratoryRate: document.getElementById("respiratoryRate").value,
            oxygenSaturation: document.getElementById("oxygenSaturation").value,

            // Respiratory assessment
            breathSounds: document.getElementById("breathSounds").value,
            secretions: document.getElementById("secretions").value,
            oxygenation: document.getElementById("oxygenation").value,

            // Clinical findings
            findings: findings,
            otherFindings: document.getElementById("otherFindings").value
        };

        // Attach assessment to patient record
        patients[patientIndex].assessment = assessment;

        // Save updated patient records
        localStorage.setItem("vapPatients", JSON.stringify(patients));

        alert("Assessment successfully saved!");

        console.log("Saved assessment:", assessment);
    });

}


// =================================
// DIAGNOSTICS RECORD STORAGE
// =================================

const diagnosticsForm = document.getElementById("diagnosticsForm");

if (diagnosticsForm) {

    diagnosticsForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get the currently selected patient
        const currentPatientId = localStorage.getItem("currentPatientId");

        if (!currentPatientId) {
            alert("No patient selected. Please save patient information first.");
            return;
        }

        // Retrieve saved patients
        let patients = JSON.parse(localStorage.getItem("vapPatients")) || [];

        // Find the current patient
        const patientIndex = patients.findIndex(
            patient => patient.patientId === currentPatientId
        );

        if (patientIndex === -1) {
            alert("Patient record not found. Please save patient information again.");
            return;
        }

        // Collect diagnostic information
        const diagnostics = {

            chestImaging: {
                imagingType: document.getElementById("imagingType").value,
                imagingDate: document.getElementById("imagingDate").value,
                imagingResult: document.getElementById("imagingResult").value,
                imagingNotes: document.getElementById("imagingNotes").value
            },

            cbc: {
                wbc: document.getElementById("wbc").value,
                neutrophils: document.getElementById("neutrophils").value,
                cbcDate: document.getElementById("cbcDate").value,
                cbcNotes: document.getElementById("cbcNotes").value
            },

            microbiology: {
                specimen: document.getElementById("specimen").value,
                cultureDate: document.getElementById("cultureDate").value,
                cultureResult: document.getElementById("cultureResult").value,
                organism: document.getElementById("organism").value,
                microNotes: document.getElementById("microNotes").value
            },

            dateRecorded: new Date().toISOString()
        };

        // Attach diagnostics to the patient
        patients[patientIndex].diagnostics = diagnostics;

        // Save updated patient records
        localStorage.setItem("vapPatients", JSON.stringify(patients));

        alert("Diagnostic results successfully saved!");

        console.log("Saved diagnostics:", diagnostics);
    });

}


// =================================
// DISPLAY SELECTED PATIENT ON PATHWAY
// =================================

const patientSummaryMessage = document.getElementById(
    "patientSummaryMessage"
);

if (patientSummaryMessage) {

    const currentPatientId = localStorage.getItem("currentPatientId");
    const patients = JSON.parse(
        localStorage.getItem("vapPatients")
    ) || [];

    const patient = patients.find(
        p => p.patientId === currentPatientId
    );

    if (!patient) {
        patientSummaryMessage.textContent =
            "No patient selected. Please save patient information first.";
    } else {

        const assessment = patient.assessment || {};
        const diagnostics = patient.diagnostics || {};
        const imaging = diagnostics.chestImaging || {};
        const cbc = diagnostics.cbc || {};
        const microbiology = diagnostics.microbiology || {};

        const bloodPressure =
            assessment.systolic || assessment.diastolic
                ? `${assessment.systolic || "—"}/${assessment.diastolic || "—"} mmHg`
                : assessment.bloodPressure || "Not recorded";

        patientSummaryMessage.textContent = `
Patient ID: ${patient.patientId}
Name: ${patient.patientName || "Not recorded"}
Age: ${patient.age || "Not recorded"}
Location: ${patient.unit || "Not recorded"}

Ventilator Start: ${patient.ventStart || "Not recorded"}
Intubation Date: ${patient.intubationDate || "Not recorded"}

Blood Pressure: ${bloodPressure}
Temperature: ${assessment.temperature || "Not recorded"}
Oxygen Saturation: ${assessment.oxygenSaturation || "Not recorded"}

Chest Imaging: ${imaging.imagingResult || "Not recorded"}
WBC: ${cbc.wbc || "Not recorded"}
Culture Result: ${microbiology.cultureResult || "Not recorded"}
Organism: ${microbiology.organism || "Not recorded"}
        `.trim();
    }
}


// =================================
// VENTILATOR ELIGIBILITY SCREENING
// =================================

const checkVentilatorEligibility = document.getElementById(
    "checkVentilatorEligibility"
);

if (checkVentilatorEligibility) {

    checkVentilatorEligibility.addEventListener("click", function() {

        const result = document.getElementById(
            "ventilatorEligibilityResult"
        );

        const eventDate = document.getElementById("eventDate").value;
        const ventOnEventDate = document.getElementById("ventOnEventDate").value;
        const ventDayBefore = document.getElementById("ventDayBefore").value;

        const currentPatientId = localStorage.getItem("currentPatientId");
        const patients = JSON.parse(
            localStorage.getItem("vapPatients")
        ) || [];

        const patient = patients.find(
            p => p.patientId === currentPatientId
        );

        if (!patient) {
            result.innerHTML = `
                <h3>Unable to Evaluate</h3>
                <p>Please save or select a patient first.</p>
            `;
            return;
        }

        if (!eventDate || !patient.ventStart ||
            !patient.admissionDate ||
            !ventOnEventDate || !ventDayBefore) {

            result.innerHTML = `
                <h3>Incomplete Information</h3>
                <p>Please provide the event date, ventilator status,
                and confirm the patient's ventilator and admission dates.</p>
            `;
            return;
        }

        // Use admission date if ventilation began before admission
        const countStartDate =
            patient.ventStart < patient.admissionDate
                ? patient.admissionDate
                : patient.ventStart;

        // Parse date-only values as UTC to avoid timezone errors
        const start = Date.parse(countStartDate + "T00:00:00Z");
        const event = Date.parse(eventDate + "T00:00:00Z");

        if (event < start) {
            result.innerHTML = `
                <h3>Invalid Dates</h3>
                <p>The event date cannot be before the ventilator
                counting start date.</p>
            `;
            return;
        }

        const ventilatorDay =
            Math.floor((event - start) / 86400000) + 1;

        const moreThanTwoDays = ventilatorDay >= 3;

        const ventilatorPresent =
            ventOnEventDate === "yes" || ventDayBefore === "yes";

        const eligible = moreThanTwoDays && ventilatorPresent;

        result.innerHTML = `
            <h3>Ventilator Timing Screening</h3>

            <p><strong>Ventilator Day:</strong> Day ${ventilatorDay}</p>

            <p><strong>More than two consecutive calendar days:</strong>
            ${moreThanTwoDays ? "Yes" : "No"}</p>

            <p><strong>Ventilator present on event date or day before:</strong>
            ${ventilatorPresent ? "Yes" : "No"}</p>

            <h3>${eligible
                ? "Timing Criteria Met"
                : "Timing Criteria Not Met"}</h3>

            <p>${eligible
                ? "The entered information meets the basic ventilator timing requirements for VAP surveillance."
                : "The entered information does not meet one or more ventilator timing requirements."}</p>

            <p><strong>Reminder:</strong> This is a preliminary
            educational screening, not a complete CDC/NHSN determination.</p>
        `;
    });
}


// =================================
// AUTOMATIC AGE-BASED PATHWAY SELECTION
// =================================

const selectedPathwayTitle = document.getElementById(
    "selectedPathwayTitle"
);

if (selectedPathwayTitle) {

    const selectedPathwayDescription = document.getElementById(
        "selectedPathwayDescription"
    );

    const neonatalNotice = document.getElementById("neonatalNotice");

    const adultPathway = document.getElementById("interactive-pathway");
    const pediatricPathway = document.getElementById("pediatric-interactive");

    const currentPatientId = localStorage.getItem("currentPatientId");

    const patients = JSON.parse(
        localStorage.getItem("vapPatients")
    ) || [];

    const patient = patients.find(
        p => p.patientId === currentPatientId
    );

    if (!patient || patient.age === "" || patient.age === null ||
        patient.age === undefined || !Number.isFinite(Number(patient.age)) ||
        Number(patient.age) < 0) {

        selectedPathwayTitle.textContent = "Patient age unavailable";

        selectedPathwayDescription.textContent =
            "Please save a patient with a valid age before selecting a pathway.";

        if (adultPathway) adultPathway.hidden = true;
        if (pediatricPathway) pediatricPathway.hidden = true;

    } else {

        const age = Number(patient.age);

        if (age <= 1) {

            selectedPathwayTitle.textContent =
                "Figure 2 — Infant Criteria";

            selectedPathwayDescription.textContent =
                "The patient is 1 year old or younger. The infant criteria are selected.";

            if (adultPathway) adultPathway.hidden = true;
            if (pediatricPathway) pediatricPathway.hidden = false;

            // Automatically select the infant age group
            const pediatricAge = document.getElementById("pediatricAge");

            if (pediatricAge) {
                pediatricAge.value = "infant";
                pediatricAge.dispatchEvent(new Event("change"));
            }

            // Flag ages that may represent a neonate
            if (age <= 28 / 365 && neonatalNotice) {
                neonatalNotice.hidden = false;
            }

        } else if (age <= 12) {

            selectedPathwayTitle.textContent =
                "Figure 2 — Child Criteria";

            selectedPathwayDescription.textContent =
                "The patient is older than 1 year and up to 12 years old. The child criteria are selected.";

            if (adultPathway) adultPathway.hidden = true;
            if (pediatricPathway) pediatricPathway.hidden = false;

            const pediatricAge = document.getElementById("pediatricAge");

            if (pediatricAge) {
                pediatricAge.value = "child";
                pediatricAge.dispatchEvent(new Event("change"));
            }

        } else {

            selectedPathwayTitle.textContent =
                "Figure 1 — Patients of Any Age";

            selectedPathwayDescription.textContent =
                "The patient is older than 12 years. The general pathway is selected.";

            if (adultPathway) adultPathway.hidden = false;
            if (pediatricPathway) pediatricPathway.hidden = true;
        }
    }
}
