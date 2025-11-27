function validateForm() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (username === "") {
        alert("Username cannot be empty.");
        return false; // Prevent form submission
    }

    if (password === "") {
        alert("Password cannot be empty.");
        return false; // Prevent form submission
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false; // Prevent form submission
    }

    // If all validations pass
    alert("Form submitted successfully!");
    return true; // Allow form submission
}