const contactForm = document.getElementById('contactForm');

if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        const formData = new FormData(contactForm);

        btn.innerHTML = '<i class="fas fa-satellite fa-spin"></i> Transmitiendo...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        fetch('send_mail.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) return response.text();
            throw new Error('Error de red');
        })
        .then(data => {
            alert(':: CONEXIÓN EXITOSA ::\n\nSus datos han sido recibidos por ORBITALDATA S.A.S.\nNos contactaremos a la brevedad.');
            contactForm.reset();
        })
        .catch(error => {
            alert('Error al enviar. Por favor escriba directamente a josfer38@gmail.com');
            console.error(error);
        })
        .finally(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            btn.style.opacity = '1';
        });
    });
}