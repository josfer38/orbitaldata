/* CONTROL DE RESPONSIVIDAD Y ADAPTACIÓN */

function applyResponsiveLayout() {
    const width = window.innerWidth;
    
    // Selectores
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    const glitchText = document.querySelector('.glitch');
    const sectionTitle = document.querySelectorAll('.section-title');
    const contactWrapper = document.querySelector('.contact-wrapper');
    const footerGrid = document.querySelector('.footer-grid');
    const footerHeaders = document.querySelectorAll('.footer-col h4');
    const footerLinks = document.querySelectorAll('.footer-links a');
    
    // Redes Sociales
    const socialContainer = document.querySelector('.social-links-vertical');
    const socialItems = document.querySelectorAll('.social-item');
    const iconBoxes = document.querySelectorAll('.icon-box');

    // MODO MÓVIL (< 768px)
    if (width <= 768) {
        if (!navLinks.classList.contains('active')) navLinks.style.display = 'none'; 
        hamburger.style.display = 'block';
        navbar.style.padding = '1rem';

        glitchText.style.fontSize = '2.5rem';
        sectionTitle.forEach(title => title.style.fontSize = '1.8rem');

        if(contactWrapper) {
            contactWrapper.style.flexDirection = 'column';
            contactWrapper.style.padding = '1.5rem';
        }

        if(footerGrid) {
            footerGrid.style.textAlign = 'center';
            footerGrid.style.gap = '2rem';
        }
        
        footerHeaders.forEach(h4 => {
            h4.style.borderLeft = 'none';
            h4.style.borderBottom = '2px solid #00f3ff';
            h4.style.display = 'inline-block';
            h4.style.paddingBottom = '5px';
            h4.style.paddingLeft = '0';
        });

        footerLinks.forEach(link => link.style.justifyContent = 'center');

        // Ajuste Redes: Pequeñas y centradas
        if(socialContainer) {
            socialContainer.style.alignItems = 'center';
            socialContainer.style.gap = '0.5rem';
        }
        socialItems.forEach(item => {
            item.style.width = '100%';
            item.style.justifyContent = 'center';
            item.style.fontSize = '0.9rem';
            item.style.padding = '2px';
        });
        iconBoxes.forEach(icon => {
            icon.style.width = '32px';
            icon.style.height = '32px';
            icon.style.fontSize = '0.9rem';
            icon.style.marginRight = '10px';
        });

    } 
    // MODO TABLET (769px - 1024px)
    else if (width > 768 && width <= 1024) {
        navLinks.style.display = 'flex';
        hamburger.style.display = 'none';
        
        const sections = document.querySelectorAll('.section-padding');
        sections.forEach(sec => sec.style.padding = '4rem 0');

        resetSocialStyles(socialContainer, socialItems, iconBoxes);
        resetFooterStyles(footerGrid, footerHeaders, footerLinks);
        if(contactWrapper) contactWrapper.style.flexDirection = 'row';
    }
    // MODO ESCRITORIO (> 1024px)
    else {
        navLinks.style.display = 'flex';
        hamburger.style.display = 'none';
        navbar.style.padding = '1rem 2rem';
        glitchText.style.fontSize = ''; 
        sectionTitle.forEach(title => title.style.fontSize = '');

        if(contactWrapper) {
            contactWrapper.style.flexDirection = 'row';
            contactWrapper.style.padding = '3rem';
        }

        resetFooterStyles(footerGrid, footerHeaders, footerLinks);
        resetSocialStyles(socialContainer, socialItems, iconBoxes);
    }
}

function resetSocialStyles(container, items, icons) {
    if(container) {
        container.style.alignItems = 'flex-start';
        container.style.gap = '0.8rem';
    }
    items.forEach(item => {
        item.style.width = '';
        item.style.justifyContent = 'flex-start';
        item.style.fontSize = '1.1rem';
        item.style.padding = '5px';
    });
    icons.forEach(icon => {
        icon.style.width = '45px';
        icon.style.height = '45px';
        icon.style.fontSize = '1.2rem';
        icon.style.marginRight = '15px';
    });
}

function resetFooterStyles(grid, headers, links) {
    if(grid) {
        grid.style.textAlign = 'left';
        grid.style.gap = '3rem';
    }
    headers.forEach(h4 => {
        h4.style.borderLeft = '3px solid #00f3ff';
        h4.style.borderBottom = 'none';
        h4.style.display = 'block';
        h4.style.paddingBottom = '0';
        h4.style.paddingLeft = '10px';
    });
    links.forEach(link => link.style.justifyContent = 'flex-start');
}

window.addEventListener('load', applyResponsiveLayout);
window.addEventListener('resize', applyResponsiveLayout);