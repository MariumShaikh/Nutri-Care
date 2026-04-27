// Toggle mobile menu
function toggleMenu() {
    const navUl = document.querySelector('.nav-links');
    navUl.classList.toggle('show');
}

// Appointment Form Validation
function validateAppointment() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let date = document.getElementById("date").value.trim();
    let msg = document.getElementById("app-msg");

    if (name === "" || email === "" || date === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields!";
        return false;
    }
    msg.style.color = "green";
    msg.innerText = "Appointment booked successfully!";
    return false; // stop form submission for demo
}

// Contact Form Validation
function validateContact() {
    let name = document.getElementById("cname").value.trim();
    let email = document.getElementById("cemail").value.trim();
    let message = document.getElementById("message").value.trim();
    let msg = document.getElementById("con-msg");

    if (name === "" || email === "" || message === "") {
        msg.style.color = "red";
        msg.innerText = "Please fill all fields!";
        return false;
    }
    msg.style.color = "green";
    msg.innerText = "Message sent successfully!";
    return false;
}