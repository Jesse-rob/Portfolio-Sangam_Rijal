const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

function toggleMenu() {
    navLinks.classList.toggle('open');
    
    const isExpanded = navLinks.classList.contains('open');
    menuButton.setAttribute('aria-expanded', isExpanded);
    
    menuButton.innerHTML = isExpanded ? 'X' : '☰'; 
}

menuButton.addEventListener('click', toggleMenu); 

const contactForm = document.querySelector('#contact form');
const messageDiv = document.createElement('div');
messageDiv.id = 'form-message';
contactForm.appendChild(messageDiv);

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const nameInput = document.getElementById('name').value;
    const emailInput = document.getElementById('email').value;

    if (nameInput === '' || emailInput === '') {
        messageDiv.textContent = 'Please fill out all required fields.';
        messageDiv.style.color = 'red'; 
    } else {
        messageDiv.textContent = 'Thank you for your message! It has been recorded.';
        messageDiv.style.color = 'green'; 
        contactForm.reset(); 
    }
});