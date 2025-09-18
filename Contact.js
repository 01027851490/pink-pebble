

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

 
    form.addEventListener('submit', function(event) {
        event.preventDefault(); 

        
        let valid = true;

        if (nameInput.value.trim() === '') {
            alert('Please enter your name.');
            valid = false;
        } else if (emailInput.value.trim() === '') {
            alert('Please enter your email.');
            valid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            alert('Please enter a valid email address.');
            valid = false;
        } else if (messageInput.value.trim() === '') {
            alert('Please enter your message.');
            valid = false;
        }

        if (valid) {
            alert('Your message has been sent successfully!');
            form.reset(); 
        }
    });
});
