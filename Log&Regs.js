
const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});

document.querySelector('.form-box.Login form').addEventListener('submit', (e) => {
    const usernameInput = document.querySelector('.form-box.Login input[type="text"]');
    const passwordInput = document.querySelector('.form-box.Login input[type="password"]');

    let isValid = true;

    clearErrors();

    if (!usernameInput.value.trim()) {
        isValid = false;
        showErrorMessage(usernameInput, 'Please enter your username.');
    }

    if (!passwordInput.value.trim()) {
        isValid = false;
        showErrorMessage(passwordInput, 'Please enter your password.');
    } else if (passwordInput.value.length < 6) {
        isValid = false;
        showErrorMessage(passwordInput, 'Password must be at least 6 characters long.');
    }

    if (!isValid) {
        e.preventDefault(); 
    } else {
        alert('Login successful!');
    }
});

document.querySelector('.form-box.register form').addEventListener('submit', (e) => {
    const usernameInput = document.querySelector('.form-box.register input[type="text"]');
    const emailInput = document.querySelector('.form-box.register input[type="email"]');
    const passwordInput = document.querySelector('.form-box.register input[type="password"]');

    let isValid = true;

    clearErrors();

    if (!usernameInput.value.trim()) {
        isValid = false;
        showErrorMessage(usernameInput, 'Please enter your username.');
    }

    if (!emailInput.value.trim()) {
        isValid = false;
        showErrorMessage(emailInput, 'Please enter your email.');
    } else if (!validateEmail(emailInput.value)) {
        isValid = false;
        showErrorMessage(emailInput, 'Please enter a valid email address.');
    }

    
    if (!passwordInput.value.trim()) {
        isValid = false;
        showErrorMessage(passwordInput, 'Please enter your password.');
    } else if (passwordInput.value.length < 6) {
        isValid = false;
        showErrorMessage(passwordInput, 'Password must be at least 6 characters long.');
    }

    if (!isValid) {
        e.preventDefault(); 
    } else {
        alert('Registration successful!');
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showErrorMessage(input, message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    input.parentElement.appendChild(errorMessage);
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach((errorMessage) => errorMessage.remove());
}