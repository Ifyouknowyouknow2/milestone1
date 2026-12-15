
// Mobile Navigation

function toggleMenu() {
    let nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}


// Event Registration

let registrations = [];

function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}


// Registration Form

let registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let college = document.getElementById("college").value;
    let phone = document.getElementById("phone").value;
    let event = document.getElementById("event").value;

    if (phone.length !== 10 || !/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    let student = {
        name: name,
        email: email,
        college: college,
        phone: phone,
        event: event
    };

    registrations.push(student);

    console.log(registrations);

    document.getElementById("successMessage").innerText =
        "Registration successful! Welcome to Festify, " + name + "!";

    registrationForm.reset();

});


// Contact Form

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("contactName").value;

    alert("Thank you " + name + "! Your message has been received.");

    contactForm.reset();

});
