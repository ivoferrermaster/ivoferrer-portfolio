const botonMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const linksMenu = document.querySelectorAll('.menu a');

// Abre o cierra el menú y avisa a los lectores de pantalla con aria-expanded
function cambiarMenu(abrir) {
    menu.classList.toggle('abierto', abrir);
    botonMenu.setAttribute('aria-expanded', abrir);
}

botonMenu.addEventListener('click', () => {
    cambiarMenu(!menu.classList.contains('abierto'));
});

linksMenu.forEach((link) => {
    link.addEventListener('click', () => {
        cambiarMenu(false);
    });
});

// Con la tecla Escape se cierra y el foco vuelve al botón
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
        cambiarMenu(false);
        botonMenu.focus();
    }
});
