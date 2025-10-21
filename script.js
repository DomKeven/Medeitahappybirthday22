// Espera a que toda la página se cargue
document.addEventListener('DOMContentLoaded', (event) => {
    
    // Busca el elemento de audio por su ID
    const audio = document.getElementById('musicaFondo');

    // Función para quitar el silencio
    function unMuteAudio() {
        if (audio.muted) {
            audio.muted = false;
            // Opcional: Quita este "listener" para que no se ejecute más
            document.body.removeEventListener('click', unMuteAudio);
        }
    }

    // Agrega un "listener" al cuerpo de la página
    // Cuando el usuario haga clic en CUALQUIER LUGAR, se ejecutará la función
    document.body.addEventListener('click', unMuteAudio);
});


    // --- A PARTIR DE AQUÍ VIENE EL SEGUNDO BLOQUE ---
    // Selecciona los nuevos contenedores
    const giftContainer = document.getElementById('giftContainer');
    const giftBox = document.getElementById('giftBox');
    const birthdayHeader = document.getElementById('birthdayHeader');
    const revealContent = document.getElementById('revealContent');
    const carouselTrack = document.getElementById('carouselTrack');
    
    // Asegurarse de que los elementos existen antes de agregarles eventos
    if (giftContainer && giftBox && birthdayHeader && revealContent) {
        giftContainer.addEventListener('click', () => {
            if (!giftBox.classList.contains('open')) {
                giftBox.classList.add('open');
                birthdayHeader.style.animation = 'fadeOut 0.8s forwards'; 

                setTimeout(() => {
                    birthdayHeader.style.display = 'none';
                    revealContent.classList.add('show'); 
                    startCarousel(); 
                }, 1000); // Dar 1 segundo para la animación de apertura de la caja
            }
        });
    }

    // --- Lógica del carrusel de fotos ---
    let currentIndex = 0;
    const intervalTime = 3000; // 3 segundos
    let images;

    if (carouselTrack) {
        images = carouselTrack.querySelectorAll('img');

        function updateCarousel() {
            if (images.length > 0) {
                carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
            }
        }

        function startCarousel() {
            if (images.length > 0) {
                setInterval(() => {
                    currentIndex = (currentIndex + 1) % images.length;
                    updateCarousel();
                }, intervalTime);
            }
        }
    }

    // Animación de fadeOut para el encabezado
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `@keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }`;
    document.head.appendChild(styleSheet);
