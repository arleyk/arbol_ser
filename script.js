// Configuración de animaciones cuando la página carga
document.addEventListener('DOMContentLoaded', function() {
    // Animación de entrada suave para cada elemento
    const elements = document.querySelectorAll('.leaf, .fruit, .root, .trunk');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = element.style.transform || 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = '';
        }, index * 100);
    });

    // Agregar efecto de partículas cuando se hace hover en elementos del árbol
    const interactiveElements = document.querySelectorAll('.leaf, .fruit, .root');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            createParticles(e.target);
            
            // Agregar clase de animación
            this.style.animationPlayState = 'paused';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
    });

    // Efecto de ondas cuando se hace clic en el tronco
    const trunk = document.querySelector('.trunk');
    if (trunk) {
        trunk.addEventListener('click', function(e) {
            createRipple(e, this);
        });
    }
});

// Función para crear partículas decorativas
function createParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Crear 5 partículas
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        // Color según el tipo de elemento
        if (element.classList.contains('leaf')) {
            particle.style.background = '#6fe081';
        } else if (element.classList.contains('fruit')) {
            particle.style.background = '#ff7b5b';
        } else {
            particle.style.background = '#9d6b47';
        }
        
        // Posición aleatoria
        const angle = (Math.PI * 2 * i) / 5;
        const distance = 30 + Math.random() * 20;
        const finalX = Math.cos(angle) * distance;
        const finalY = Math.sin(angle) * distance;
        
        document.body.appendChild(particle);
        
        // Animar partícula
        requestAnimationFrame(() => {
            particle.style.transition = 'all 0.6s ease-out';
            particle.style.transform = `translate(${finalX}px, ${finalY}px)`;
            particle.style.opacity = '0';
        });
        
        // Remover partícula después de la animación
        setTimeout(() => {
            particle.remove();
        }, 600);
    }
}

// Función para crear efecto de ondas/ripple
function createRipple(event, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const diameter = Math.max(rect.width, rect.height) * 2;
    
    ripple.style.position = 'absolute';
    ripple.style.width = ripple.style.height = '0px';
    ripple.style.left = (event.clientX - rect.left - diameter / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - diameter / 2) + 'px';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.3)';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '10';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    requestAnimationFrame(() => {
        ripple.style.transition = 'all 0.6s ease-out';
        ripple.style.width = ripple.style.height = diameter + 'px';
        ripple.style.opacity = '0';
    });
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Función para animación de "respiración" en el árbol
function breathingAnimation() {
    const tree = document.querySelector('.tree');
    if (tree) {
        setInterval(() => {
            tree.style.transform = 'scale(1.02)';
            setTimeout(() => {
                tree.style.transition = 'transform 2s ease-in-out';
                tree.style.transform = 'scale(1)';
            }, 50);
        }, 4000);
    }
}

// Iniciar animación de respiración cuando la página carga
window.addEventListener('load', function() {
    setTimeout(breathingAnimation, 2000);
});

// Agregar tooltips mejorados (si los navegadores no los soportan bien)
document.querySelectorAll('[title]').forEach(element => {
    element.addEventListener('mouseenter', function(e) {
        const title = this.getAttribute('title');
        if (title) {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = title;
            tooltip.style.position = 'absolute';
            tooltip.style.pointerEvents = 'none';
            tooltip.style.zIndex = '10000';
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = (rect.left + rect.width / 2) + 'px';
            tooltip.style.top = (rect.top - 10) + 'px';
            tooltip.style.transform = 'translate(-50%, -100%)';
            
            setTimeout(() => {
                tooltip.style.transition = 'opacity 0.3s ease';
                tooltip.style.opacity = '0';
                setTimeout(() => tooltip.remove(), 300);
            }, 150);
        }
    });
});

