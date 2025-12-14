document.addEventListener("DOMContentLoaded", function () {

    const adminOpt = document.querySelector(".admin-option");
    const underOpt = document.querySelector(".under-option");
    const slider = document.querySelector(".slider");

    // Toggle Admin
    adminOpt.addEventListener("click", () => {
        adminOpt.classList.add("active");
        underOpt.classList.remove("active");
        slider.style.transform = "translateX(0%)";
    });

    // Toggle Underwriter
    underOpt.addEventListener("click", () => {
        underOpt.classList.add("active");
        adminOpt.classList.remove("active");
        slider.style.transform = "translateX(100%)";
    });

    // -------------------------------
    // ⭐ LOGIN LOGIC (updated safely)
    // -------------------------------
    const loginForm = document.getElementById("loginForm");

    // 🔒 HARDCODED USERS
    const ADMIN = {
        userid: "admin@star.com",
        password: "Admin@123"
    };

    const UNDERWRITER = {
        userid: "uw@star.com",
        password: "Under@123"
    };

    // ✅ Validators
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function isValidPassword(password) {
        const re = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
        return re.test(password);
    }

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const userid = document.getElementById("userid").value.trim();
        const password = document.getElementById("password").value.trim();

        // EMPTY CHECK
        if (!userid || !password) {
            alert("User ID and Password are required");
            return;
        }

        // EMAIL VALIDATION
        if (!isValidEmail(userid)) {
            alert("Invalid Email format");
            return;
        }

        // PASSWORD VALIDATION
        if (!isValidPassword(password)) {
            alert(
                "Password must be 8+ chars with 1 capital, 1 number & 1 special character"
            );
            return;
        }

        // ---------------- ADMIN LOGIN ----------------
        if (adminOpt.classList.contains("active")) {

            if (userid === ADMIN.userid && password === ADMIN.password) {
                  localStorage.setItem("role", "admin");
                window.location.href = "main.html";
            } else {
                alert("Invalid Admin credentials");
            }

            return;
        }

        // ---------------- UNDERWRITER LOGIN ----------------
        if (underOpt.classList.contains("active")) {

            if (userid === UNDERWRITER.userid && password === UNDERWRITER.password) {
                 localStorage.setItem("role", "underwriter"); 
                window.location.href = "main.html";
            } else {
                alert("Invalid Underwriter credentials");
            }
        }
    });
});
