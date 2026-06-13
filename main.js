const emailInput = document.getElementById('email');
const requestAccessBtn = document.getElementById('rAccess');
const errorMsg = document.querySelector('.error-msg');
let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

requestAccessBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();

    if (!email) {
        errorMsg.classList.add('active');
        errorMsg.innerText = 'Please enter your email address';
    } else if (!regex.test(email)) {
        errorMsg.classList.add('active');
        errorMsg.innerText = 'Oops! Please check your email';
    } else {
        errorMsg.classList.remove('active');
        errorMsg.innerText = '';
    }
})