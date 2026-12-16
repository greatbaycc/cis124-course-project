let contactForm = document.querySelector("#contactForm");
contactForm.addEventListener("submit", checkForm);

function checkForm(event) {
    let fullName = contactForm.fullName.value;
    if (fullName.length < 5 || fullName.length > 50) {
        console.log("Name length out of range");
        event.preventDefault();
    }

}

