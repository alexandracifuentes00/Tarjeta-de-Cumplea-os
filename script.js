const btn = document.getElementById('action-btn');
const closeLetterBtn = document.getElementById('close-letter-btn');
const flame = document.getElementById('flame');
const starsContainer = document.getElementById('stars-container');
const birthdayCard = document.getElementById('birthday-card');
const loveLetter = document.getElementById('love-letter');

// Asegura que la carta empiece oculta al recargar
loveLetter.style.display = 'none';

// 1. Generador automático de estrellas flotantes en el fondo
function createStar() {
    const star = document.createElement('div');
    star.classList.add('star');
    
    const size = Math.random() * 12 + 10; 
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}vw`;
    
    const duration = Math.random() * 4 + 5; 
    star.style.animationDuration = `${duration}s`;
    
    starsContainer.appendChild(star);
    
    setTimeout(() => {
        star.remove();
    }, duration * 1000);
}
setInterval(createStar, 400);

// 2. Interacción del botón principal (Pedir Deseo)
btn.addEventListener('click', () => {
    flame.style.opacity = '0';
    birthdayCard.classList.add('fade-out');
    
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 180,
            spread: 90,
            origin: { y: 0.6 }
        });
    }

    setTimeout(() => {
        birthdayCard.style.display = 'none'; 
        loveLetter.style.display = 'block';  
        setTimeout(() => {
            loveLetter.classList.remove('hidden');
        }, 50);
    }, 500);
});

// 3. Interacción para regresar a la tarjeta principal
closeLetterBtn.addEventListener('click', () => {
    loveLetter.classList.add('hidden');
    
    setTimeout(() => {
        loveLetter.style.display = 'none';
        birthdayCard.style.display = 'block';
        setTimeout(() => {
            birthdayCard.classList.remove('fade-out');
            flame.style.opacity = '1';
        }, 50);
    }, 500);
});
