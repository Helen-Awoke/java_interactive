// -------- FAQ Toggle Functionality --------
const faqButtons = document.querySelectorAll('.faq-question');

faqButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Toggle visibility of the next sibling element (the answer)
        const answer = button.nextElementSibling;
        if(answer.style.display === 'block') {
            answer.style.display = 'none';
        } else {
            answer.style.display = 'block';
        }
    });
});

// -------- Background Color Changer --------
const colorButton = document.getElementById('colorButton');

colorButton.addEventListener('click', () => {
    // Random color generator
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    document.body.style.backgroundColor = randomColor;
});

// -------- Custom Form Validation --------
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Custom validation
    if(name === "" ||email=== "" ||message === "") {
        formMessage.textContent = "All fields are required!";
        return;
    }

    if(!email.includes('@')) {
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    // If validation passes
    formMessage.style.color = "green";
    formMessage.textContent = "Form submitted successfully!";
    
    // Reset form fields
    contactForm.reset();
});