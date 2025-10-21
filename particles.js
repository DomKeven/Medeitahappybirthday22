document.addEventListener('DOMContentLoaded', () => {
    // Lista de imágenes de flores que DEBES tener en tu carpeta /img/
    const particleImages = [
        'img/gerbera_morada.jpg',
        'img/rosas_rojas.jpg',
        'img/petalo_rosas.jpg'
    ];
    
    // Lista de brillos (emojis aún se ven bien para esto)
    const sparkles = ['✨🪻', '🥳', '💖'];

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Decidir si es una flor o un brillo
        if (Math.random() > 0.3) { // 70% de probabilidad de ser una flor
            const img = document.createElement('img');
            img.src = particleImages[Math.floor(Math.random() * particleImages.length)];
            img.style.width = `${Math.random() * 50 + 40}px`;
            img.style.filter = `blur(${Math.random() * 1.5}px)`; // Algunas más enfocadas que otras
            particle.appendChild(img);
        } else { // 30% de ser un brillo
            particle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            particle.style.fontSize = `${Math.random() * 1 + 0.8}rem`;
            particle.style.color = '#ffc200'; // Dorados
        }

        particle.style.left = `${Math.random() * 100}vw`;
        
        const duration = Math.random() * 7 + 5; // Duración entre 5 y 12 segundos
        particle.style.animationDuration = `${duration}s`;
        
        // Movimiento horizontal (vaivén)
        particle.style.setProperty('--x-movement', `${Math.random() * 100 - 50}px`); // De -50px a +50px
        particle.style.opacity = Math.random() * 0.7 + 0.3; // Opacidad variable

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Crea partículas más espaciadas para no saturar
    setInterval(createParticle, 400);
});