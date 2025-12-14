let currentStep = 0;
let stepperInitialized = false;

function initPolicyStepper() {
  if (stepperInitialized) return;
  stepperInitialized = true;
  const steps = document.querySelectorAll(".policy-card");
  const stepper = document.querySelectorAll(".step");

  function showStep(index) {
    steps.forEach((card, i) => {
      card.style.display = i === index ? "block" : "none";
    });

    stepper.forEach((s, i) => {
      s.classList.toggle("active", i === index);
    });
  }

  showStep(currentStep);

  // 🔥 SINGLE CLICK HANDLER (THIS IS THE FIX)
  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      if (!validateStep(currentStep)) return;

      if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
      } else {
        alert("Policy Generated Successfully");
      }
    });
  });

  // ✅ BACK BUTTONS
  document.querySelectorAll(".back-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
      }
    });
  });

  function validateStep(stepIndex) {
    const card = document.querySelectorAll(".policy-card")[stepIndex];
    const fields = card.querySelectorAll("input, select");

    for (let field of fields) {
      const value = field.value.trim();
      const name = field.name;

      if (!value) {
        alert(`${name} is required`);
        field.focus();
        return false;
      }

      switch (name) {
        case "vehicleNo":
          if (value.length < 6) {
            alert("Vehicle No must be at least 6 characters");
            return false;
          }
          break;

        case "engineNo":
        case "chassisNo":
          if (value.length < 5) {
            alert(`${name} must be at least 5 characters`);
            return false;
          }
          break;

        case "mobile":
          if (!/^\d{10}$/.test(value)) {
            alert("Mobile number must be 10 digits");
            return false;
          }
          break;

        case "email":
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            alert("Invalid Email ID");
            return false;
          }
          break;

        case "premium":
          if (isNaN(value) || Number(value) <= 0) {
            alert("Premium must be a valid number");
            return false;
          }
          break;
      }
    }

    return true;
  }
}
