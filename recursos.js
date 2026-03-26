// Datos de los recursos
const datosRecursos = {
    organizaciones: {
        titulo: '🌱 Organizaciones Ambientales',
        descripcion: 'Estas organizaciones trabajan directamente en la protección del Ártico y la lucha contra el cambio climático. Únete a sus campañas y contribuye a nivel global.',
        enlace: 'https://www.wwf.org/arctic'
    },
    educacion: {
        titulo: '📚 Recursos Educativos',
        descripcion: 'Aprende más sobre el cambio climático y el Ártico a través de documentales, cursos en línea y artículos científicos de las plataformas más reconocidas del mundo.',
        enlace: 'https://www.nationalgeographic.com/environment/arctic/'
    },
    carbono: {
        titulo: '♻️ Reducir Tu Huella de Carbono',
        descripcion: 'Cada pequeña acción suma. Descubre cómo calcular tu huella de carbono y qué cambios prácticos puedes hacer en tu vida diaria para reducirla significativamente.',
        enlace: 'https://www.carbonfootprint.com/'
    },
    politica: {
        titulo: '✊ Acción Política',
        descripcion: 'Tu voz importa. Conoce cómo contactar a tus representantes, apoyar políticas ambientales y participar activamente en decisiones que afectan el futuro del planeta.',
        enlace: 'https://act.greenpeace.org/'
    },
    donaciones: {
        titulo: '❤️ Apoya con tu Donación',
        descripcion: 'Las organizaciones ambientales necesitan apoyo financiero para realizar investigaciones y proteger el Ártico. Tu donación, sin importar el monto, marca la diferencia.',
        enlace: 'https://www.wwf.org.br/nosso_trabalho/conservacao/artico/'
    },
    comunidad: {
        titulo: '👥 Únete a Nuestra Comunidad',
        descripcion: 'No estás solo en este movimiento. Conecta con otros activistas ambientales, comparte ideas y crea redes de cambio en tu comunidad local y global.',
        enlace: 'https://www.facebook.com/SaveTheArctic/'
    }
};

// Elementos del DOM
const modal = document.getElementById('modal-recurso');
const closeBtn = document.getElementById('close-modal');
const botonesRecursos = document.querySelectorAll('.btn-recurso');

// Evento para abrir el modal
botonesRecursos.forEach(boton => {
    boton.addEventListener('click', (e) => {
        e.preventDefault();
        const tipoRecurso = boton.getAttribute('data-recurso');
        const recurso = datosRecursos[tipoRecurso];
        
        if (recurso) {
            document.getElementById('modal-titulo').textContent = recurso.titulo;
            document.getElementById('modal-descripcion').textContent = recurso.descripcion;
            document.getElementById('modal-enlace').href = recurso.enlace;
            modal.style.display = 'block';
        }
    });
});

// Cerrar el modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Cerrar el modal cuando se hace clic fuera del contenido
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Efecto de animación en las tarjetas al cargar
document.addEventListener('DOMContentLoaded', () => {
    const tarjetas = document.querySelectorAll('.recurso-card');
    tarjetas.forEach((tarjeta, index) => {
        tarjeta.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s both`;
    });
});

// Efecto de scroll suave para enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
