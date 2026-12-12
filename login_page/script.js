
// Get HTML elements
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const goToSignup = document.getElementById("goToSignup");
const goToLogin = document.getElementById("goToLogin");

// Function to show Login form
function showLogin() {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");
}

// Function to show Signup form
function showSignup() {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");
}

// Tab click events
loginTab.addEventListener("click", showLogin);
signupTab.addEventListener("click", showSignup);

// Switch links
goToSignup.addEventListener("click", function(event) {
    event.preventDefault();
    showSignup();
});

goToLogin.addEventListener("click", function(event) {
    event.preventDefault();
    showLogin();
});

// Login form submission
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    window.location.href = "../home/home.html";
});

// Signup form submission
signupForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const password =
        document.getElementById("signupPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    window.location.href = "../home/home.html";
});

// Forgot password
document.getElementById("forgotPassword")
    .addEventListener("click", function(event) {
        event.preventDefault();
        alert("Forgot password feature will be available soon!");
    });
