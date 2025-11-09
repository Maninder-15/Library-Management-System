// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", function() {
    
    // Get the login form element
    const loginForm = document.getElementById("loginForm");

    // Add an event listener for the 'submit' event
    loginForm.addEventListener("submit", function(event) {
        // Prevent the form from submitting the traditional way
        event.preventDefault(); 
        
        // Get the values from the form
        const username = document.getElementById("username").value;
        const userType = document.querySelector('input[name="userType"]:checked').value;

        // --- LOGIN LOGIC ---
        // This is where you validate the user.
        // Since we have no database, we'll use the hardcoded values you requested.

        if (userType === "admin" && username === "admin") {
            // If user is 'admin' and username is 'admin', redirect to admin dashboard
            alert("Admin login successful! Redirecting...");
            // We will create 'admin_dashboard.html' in the next step
            window.location.href = "admin_dashboard.html"; 
        
        } else if (userType === "student" && username === "student") {
            // If user is 'student' and username is 'student', redirect to student dashboard
            alert("Student login successful! Redirecting...");
            // We will create 'student_dashboard.html' in a future step
            window.location.href = "student_dashboard.html";
        
        } else {
            // If credentials don't match
            alert("Invalid username or user type. Please try again.");
        }
    });
});