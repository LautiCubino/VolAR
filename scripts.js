document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll(".nav-link");
    let currentPage = window.location.pathname.split("/").pop() || "index.html";

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
});



/* -----------Efecto Tipeado-----------*/
const frases = [
"Descubre nuevos destinos",
"Viaja con nosotros",
"La aventura comienza aquí"
];

// elemento donde se va a escribir
const typedTextElement = document.getElementById("typed-text");

if (typedTextElement) {  // 👈 solo corre si existe el elemento
    let i = 0; // índice de la frase
    let j = 0; // índice de la letra

    function type() {
    const current = frases[i];

    if (j < current.length) {
    // escribe letra por letra
    typedTextElement.textContent += current[j];
    j++;
    setTimeout(type, 100); // velocidad de escritura
    } else {
    // espera un poco y borra todo de golpe
    setTimeout(() => {
        typedTextElement.textContent = "";
        j = 0;
        i = (i + 1) % frases.length; // pasa a la siguiente frase
        type();
      }, 1500); // tiempo visible antes de desaparecer
    }
}

// iniciar animación
type();
}


/* -----------Carrusel----------*/
document.addEventListener('DOMContentLoaded', () => {
const carrusel = document.querySelector('.carrusel-items');
const puntos = document.querySelectorAll('.punto');
let index = 0;
let intervalo;

function moverCarrusel(i) {
    carrusel.style.transform = `translateX(-${i * 100}%)`;
    puntos.forEach(p => p.classList.remove('activo'));
    puntos[i].classList.add('activo');
}

puntos.forEach((punto, i) => {
    punto.addEventListener('click', () => {
    index = i;
    moverCarrusel(index);
    });
});

function startAutoplay() {
    intervalo = setInterval(() => {
    index = (index + 1) % puntos.length;
    moverCarrusel(index);
    }, 5000);
}

function stopAutoplay() {
    clearInterval(intervalo);
}

  // Pausar/reanudar cuando el mouse entra/sale de una tarjeta
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('mouseenter', stopAutoplay);
    item.addEventListener('mouseleave', startAutoplay);
});

  // Iniciar autoplay
startAutoplay();
});
