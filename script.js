/* ============================================
   📝 CONFIGURACIÓN DEL JUEGO
   ============================================ */

// ===== PREMIOS =====
// AQUÍ PUEDES CAMBIAR LOS PREMIOS
// Agrega o elimina items según necesites
const premios = [
   { icon: '🎮', name: 'Una cadena' },
    { icon: '📱', name: 'Crema skala' },
    { icon: '💄', name: 'Maquillaje' },
    { icon: '👗', name: 'Beso conmigo' },
    { icon: '🍕', name: 'Salida a Comer' },
    { icon: '🎬', name: 'Visitarme' },
];

// ===== CONFIGURACIÓN =====
let seleccionesRestantes = 2; // CAMBIA ESTE NÚMERO para permitir más o menos selecciones
let juegoIniciado = false;
let premiosRevelados = [];

// Referencias a elementos del DOM
const inicioScreen = document.getElementById('inicioScreen');
const gameScreen = document.getElementById('gameScreen');
const btnComenzar = document.getElementById('btnComenzar');
const prizesGrid = document.getElementById('prizesGrid');
const instructions = document.getElementById('instructions');
const choicesLeft = document.getElementById('choicesLeft');

/* ============================================
   FUNCIONES PRINCIPALES
   ============================================ */

/**
 * Mezcla un array aleatoriamente (algoritmo Fisher-Yates)
 */
function mezclarArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

/**
 * Crea las tarjetas de premios YA TAPADAS desde el inicio
 */
function crearTarjetasTapadas() {
    const premiosMezclados = mezclarArray(premios);
    prizesGrid.innerHTML = '';
    premiosRevelados = [];
    
    premiosMezclados.forEach((premio, index) => {
        const card = document.createElement('div');
        card.className = 'prize-card covered';
        card.dataset.index = index;
        card.innerHTML = '<div class="cover-text">💕</div>';
        prizesGrid.appendChild(card);
        premiosRevelados.push(premio);
    });
}

/**
 * ANIMACIÓN PROFESIONAL: Las cartas se juntan al centro, se mezclan y se expanden
 */
function mezclarCartasProfesional() {
    const cards = document.querySelectorAll('.prize-card');
    const grid = prizesGrid;
    const gridRect = grid.getBoundingClientRect();
    const centerX = gridRect.width / 2;
    const centerY = gridRect.height / 2;

    // Paso 1: Calcular distancia al centro para cada carta
    cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left - gridRect.left + rect.width / 2;
        const cardCenterY = rect.top - gridRect.top + rect.height / 2;
        
        const deltaX = centerX - cardCenterX;
        const deltaY = centerY - cardCenterY;
        
        // Establecer variables CSS para la animación
        card.style.setProperty('--tx', `${deltaX}px`);
        card.style.setProperty('--ty', `${deltaY}px`);
    });

    // Paso 2: Animar cartas hacia el centro
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('gathering');
        }, index * 50);
    });

    // Paso 3: Reorganizar premios mientras están en el centro
    setTimeout(() => {
        reorganizarPremios();
    }, 1000);

    // Paso 4: Expandir cartas desde el centro a sus nuevas posiciones
    setTimeout(() => {
        const newCards = document.querySelectorAll('.prize-card');
        
        // Recalcular posiciones para las nuevas cartas
        newCards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left - gridRect.left + rect.width / 2;
            const cardCenterY = rect.top - gridRect.top + rect.height / 2;
            
            const deltaX = centerX - cardCenterX;
            const deltaY = centerY - cardCenterY;
            
            card.style.setProperty('--tx', `${deltaX}px`);
            card.style.setProperty('--ty', `${deltaY}px`);
        });

        newCards.forEach((card, index) => {
            card.classList.remove('gathering');
            setTimeout(() => {
                card.classList.add('expanding');
                setTimeout(() => {
                    card.classList.remove('expanding');
                }, 1000);
            }, index * 50);
        });
    }, 1200);
}

/**
 * Reorganiza realmente los premios en el grid (manteniéndolos tapados)
 */
function reorganizarPremios() {
    const premiosMezclados = mezclarArray(premiosRevelados);
    prizesGrid.innerHTML = '';
    premiosRevelados = [];
    
    premiosMezclados.forEach((premio, index) => {
        const card = document.createElement('div');
        card.className = 'prize-card covered';
        card.dataset.index = index;
        card.innerHTML = '<div class="cover-text">💕</div>';
        prizesGrid.appendChild(card);
        premiosRevelados.push(premio);
    });
}

/**
 * Habilita el click en las cartas para seleccionar
 */
function habilitarSeleccion() {
    const cards = document.querySelectorAll('.prize-card');
    cards.forEach(card => {
        card.addEventListener('click', seleccionarPremio);
    });
    instructions.textContent = '💝 Elige 2 sorpresas para ti, mi amor 💝';
    juegoIniciado = true;
}

/**
 * Maneja la selección de un premio
 */
function seleccionarPremio(e) {
    if (!juegoIniciado || seleccionesRestantes === 0) return;
    
    const card = e.currentTarget;
    
    // Si ya está revelada, no hacer nada
    if (card.classList.contains('revealed')) return;
    
    // Revelar premio
    const index = card.dataset.index;
    const premio = premiosRevelados[index];
    
    card.classList.remove('covered');
    card.classList.add('revealed');
    card.innerHTML = `
        <div class="prize-icon">${premio.icon}</div>
        <div class="prize-name">${premio.name}</div>
    `;
    card.removeEventListener('click', seleccionarPremio);
    
    // Actualizar contador de selecciones
    seleccionesRestantes--;
    choicesLeft.textContent = `Sorpresas restantes: ${seleccionesRestantes} 💕`;
    
    // Si ya no quedan selecciones, mostrar mensaje final
    if (seleccionesRestantes === 0) {
        setTimeout(() => {
            // AQUÍ PUEDES CAMBIAR EL MENSAJE FINAL
            instructions.textContent = '💖 ¡Estos son tus regalos, mi amor! Espero que te gusten 💖';
            instructions.style.background = 'linear-gradient(135deg, #ff6b9d 0%, #ffd4d4 100%)';
            instructions.style.color = 'white';
            instructions.style.fontWeight = 'bold';
            instructions.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
        }, 500);
    }
}

/* ============================================
   INICIALIZACIÓN DEL JUEGO
   ============================================ */

/**
 * Evento para comenzar el juego
 * Secuencia: Crear cartas tapadas → Mezclar → Habilitar selección
 */
btnComenzar.addEventListener('click', () => {
    // Ocultar pantalla de inicio y mostrar juego
    inicioScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    // Crear las tarjetas YA TAPADAS
    crearTarjetasTapadas();
    
    // Mostrar mensaje de mezcla
    instructions.textContent = '✨ Mezclando tus sorpresas... ✨';
    
    // TIEMPOS DEL JUEGO (en milisegundos)
    // 1000 = 1 segundo
    
    // Paso 1: Pequeña pausa inicial
    setTimeout(() => {
        // Paso 2: Mezcla profesional - cartas al centro y expansión
        mezclarCartasProfesional();
        
        // Paso 3: Habilitar selección después de la animación completa
        setTimeout(() => {
            habilitarSeleccion();
        }, 2500); // Esperar a que termine toda la secuencia de mezcla
    }, 1000); // Pausa de 1 segundo antes de comenzar la mezcla
});