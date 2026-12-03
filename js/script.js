/* PARALLAX DEL HERO */
const elementosParallax = document.querySelectorAll('.parallax');
let esperandoCuadro = false;

function moverParallax() {
    elementosParallax.forEach((elemento) => {
        const velocidad = elemento.dataset.speed;
        elemento.style.transform = `translateY(${window.scrollY * velocidad}px)`;
    });
    esperandoCuadro = false;
}

// requestAnimationFrame: como mucho un cálculo por cuadro, aunque el scroll dispare muchos eventos
window.addEventListener('scroll', () => {
    if (!esperandoCuadro) {
        esperandoCuadro = true;
        requestAnimationFrame(moverParallax);
    }
}, { passive: true });
