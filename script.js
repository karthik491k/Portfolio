function showMessage() {
    alert("Welcome to my portfolio website!");
}

function sendMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    alert("Thank you, " + name + "! Your message has been sent successfully.");
    return false; // prevent actual form submission
}
document.getElementById("contactForm").onsubmit = sendMessage;