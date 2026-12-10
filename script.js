// Ensure script runs only after DOM is fully loaded
console.log("java is loaded");
document.addEventListener("DOMContentLoaded", function () {
    // Predefined user credentials
    const users = {
        'admin': '123456',
        'staff': '1234'
    };

    // Function to validate login credentials
    function validateLogin(event) {
        event.preventDefault();  // Prevent form submission default behavior
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!username || !password) {
            alert("Please enter both Email ID and Password.");
            return;
        }

        if (users[username] && users[username] === password) {
            alert(`Welcome, ${username}!`);
            window.location.href = "redirect.html";  // Redirect to patient data entry
        } else {
            alert("Unauthorized login or wrong password.");
        }
    }

    // Attach event listener to the login button
    const loginButton = document.querySelector(".login-btn");
    if (loginButton) {
        loginButton.addEventListener("click", validateLogin);
    }

    // Remember Me Functionality
    const rememberMeCheckbox = document.getElementById('remember-me');

    if (rememberMeCheckbox) {
        rememberMeCheckbox.addEventListener('change', function () {
            if (this.checked) {
                localStorage.setItem('username', document.getElementById('username').value);
                localStorage.setItem('password', document.getElementById('password').value);
            } else {
                localStorage.removeItem('username');
                localStorage.removeItem('password');
            }
        });

        // Auto-fill saved credentials
        if (localStorage.getItem('username') && localStorage.getItem('password')) {
            document.getElementById('username').value = localStorage.getItem('username');
            document.getElementById('password').value = localStorage.getItem('password');
            rememberMeCheckbox.checked = true;
        }
    }
});
