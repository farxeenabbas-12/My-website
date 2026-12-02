
// LOGIN FUNCTIONALITY

const loginForm = document.getElementById("login-form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        if (username === "" || password === "") {
            alert("Please enter your details.");
            return;
        }

        localStorage.setItem("studentName", username);

        window.location.href = "dashboard.html";

    });

}


// DISPLAY STUDENT NAME

const studentNames = document.querySelectorAll(".student-name");

const savedName = localStorage.getItem("studentName");

studentNames.forEach(function(element) {

    if (savedName) {
        element.textContent = savedName;
    }

});


// LOGOUT FUNCTIONALITY

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        localStorage.removeItem("studentName");

        window.location.href = "login.html";

    });

}


// GPA CALCULATOR

const calculateButton = document.getElementById("calculate-btn");

if (calculateButton) {

    calculateButton.addEventListener("click", function() {

        const creditHours = Number(
            document.getElementById("credit-hours").value
        );

        const gradePoints = Number(
            document.getElementById("grade-points").value
        );

        const result = document.getElementById("gpa-result");

        if (
            !Number.isFinite(creditHours) ||
            !Number.isFinite(gradePoints) ||
            creditHours <= 0 ||
            gradePoints < 0 ||
            gradePoints > 4
        ) {

            result.textContent = "Please enter valid values.";
            return;

        }

        const gpa = gradePoints;

        result.textContent = "Your GPA is: " + gpa.toFixed(2);

    });

}
