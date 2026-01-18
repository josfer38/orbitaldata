// Funcionalidad del Menú Responsivo (Hamburguesa)
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Cerrar menú automáticamente al hacer clic en un enlace (Mejora UX Móvil)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Efecto "Smooth Scroll" para navegación suave entre secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Simulación de Envío de Formulario de Contacto
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Aquí iría la lógica real para enviar a un servidor (PHP, Node, etc.)
        alert('Gracias por contactar a ORBITALDATA S.A.S. Hemos recibido su mensaje y nos pondremos en contacto pronto.');
        this.reset();
    });
}