// script.js
// Efecto de bolas de nieve cayendo
function createSnowflake() {
    const snowContainer = document.getElementById('snow-container');
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    
    // Tamaño aleatorio entre 5 y 15px
    const size = Math.random() * 10 + 5;
    snowflake.style.width = `${size}px`;
    snowflake.style.height = `${size}px`;
    
    // Posición horizontal aleatoria
    snowflake.style.left = `${Math.random() * 100}%`;
    
    // Duración de caída aleatoria entre 3 y 8 segundos
    const duration = Math.random() * 5 + 3;
    snowflake.style.animationDuration = `${duration}s`;
    
    // Opacidad aleatoria
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;
    
    snowContainer.appendChild(snowflake);
    
    // Eliminar la bola de nieve después de que caiga
    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

// Crear bolas de nieve continuamente
setInterval(createSnowflake, 200);

// Animación de entrada para las tarjetas al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Observar todas las tarjetas
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Efecto parallax suave en el header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
});