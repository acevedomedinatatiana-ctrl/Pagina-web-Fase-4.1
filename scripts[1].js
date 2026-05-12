/* ===================================================
   Colombia Viva – Agencia de Turismo
   Programación Web UNAD | Fase 4 – scripts.js
   Archivo JavaScript EXTERNO con todos los elementos
   dinámicos del sitio web.
   =================================================== */

// ==================================================
// 1. MENÚS DESPLEGABLES
//    Usando eventos mouseover y mouseout
//    sobre los elementos con clase "has-dropdown"
// ==================================================

/**
 * Abre un menú desplegable mostrando el dropdown correspondiente.
 * Se activa con el evento mouseover.
 * @param {string} menuId - ID del elemento <li> padre
 * @param {string} dropdownId - ID del <ul> dropdown a mostrar
 */
function abrirDropdown(menuId, dropdownId) {
  var menu     = document.getElementById(menuId);
  var dropdown = document.getElementById(dropdownId);
  if (menu && dropdown) {
    dropdown.classList.add('abierto');
  }
}

/**
 * Cierra un menú desplegable ocultando el dropdown.
 * Se activa con el evento mouseout.
 * @param {string} menuId - ID del elemento <li> padre
 * @param {string} dropdownId - ID del <ul> dropdown a ocultar
 */
function cerrarDropdown(menuId, dropdownId) {
  var menu     = document.getElementById(menuId);
  var dropdown = document.getElementById(dropdownId);
  if (menu && dropdown) {
    dropdown.classList.remove('abierto');
  }
}

/**
 * Inicializa los menús desplegables asignando los eventos
 * mouseover y mouseout a cada ítem de navegación con dropdown.
 */
function inicializarMenus() {

  // --- Menú Destinos ---
  var menuDestinos = document.getElementById('menu-destinos');
  if (menuDestinos) {
    menuDestinos.addEventListener('mouseover', function () {
      abrirDropdown('menu-destinos', 'dropdown-destinos');
    });
    menuDestinos.addEventListener('mouseout', function () {
      cerrarDropdown('menu-destinos', 'dropdown-destinos');
    });
  }

  // --- Menú Servicios ---
  var menuServicios = document.getElementById('menu-servicios');
  if (menuServicios) {
    menuServicios.addEventListener('mouseover', function () {
      abrirDropdown('menu-servicios', 'dropdown-servicios');
    });
    menuServicios.addEventListener('mouseout', function () {
      cerrarDropdown('menu-servicios', 'dropdown-servicios');
    });
  }
}


// ==================================================
// 2. SLIDER DE IMÁGENES
//    Con setInterval para navegación automática
//    y botones para navegación manual
// ==================================================

var slideActual   = 0;        // Índice del slide visible
var totalSlides   = 0;        // Total de slides disponibles
var intervaloAuto = null;     // Referencia al intervalo automático
var INTERVALO_MS  = 4500;     // Tiempo entre cambios automáticos (ms)

/**
 * Mueve el slider al slide indicado por el índice.
 * Actualiza también los indicadores (dots).
 * @param {number} indice - Índice del slide a mostrar
 */
function irASlide(indice) {
  var track = document.getElementById('sliderTrack');
  if (!track) return;

  // Control de límites (circular)
  if (indice >= totalSlides) {
    slideActual = 0;
  } else if (indice < 0) {
    slideActual = totalSlides - 1;
  } else {
    slideActual = indice;
  }

  // Mover el track con CSS transform
  track.style.transform = 'translateX(-' + (slideActual * 100) + '%)';

  // Actualizar dots
  var dots = document.querySelectorAll('.dot');
  dots.forEach(function (dot, i) {
    dot.classList.toggle('activo', i === slideActual);
  });
}

/**
 * Avanza o retrocede el slider manualmente.
 * Reinicia el intervalo automático para evitar saltos.
 * @param {number} direccion - 1 (siguiente) o -1 (anterior)
 */
function cambiarSlide(direccion) {
  irASlide(slideActual + direccion);
  reiniciarIntervalo();
}

/**
 * Reinicia el temporizador automático del slider.
 * Evita que el intervalo se apile al navegar manualmente.
 */
function reiniciarIntervalo() {
  if (intervaloAuto) {
    clearInterval(intervaloAuto);
  }
  intervaloAuto = setInterval(function () {
    irASlide(slideActual + 1);
  }, INTERVALO_MS);
}

/**
 * Crea dinámicamente los indicadores (dots) del slider
 * y los inserta en el contenedor #sliderDots.
 */
function crearDots() {
  var contenedor = document.getElementById('sliderDots');
  if (!contenedor) return;

  contenedor.innerHTML = '';

  for (var i = 0; i < totalSlides; i++) {
    var dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('activo');

    // Capturar el índice correctamente dentro del closure
    (function (indice) {
      dot.addEventListener('click', function () {
        irASlide(indice);
        reiniciarIntervalo();
      });
    })(i);

    contenedor.appendChild(dot);
  }
}

/**
 * Inicializa el slider: cuenta los slides, crea los dots
 * y arranca el intervalo automático.
 */
function inicializarSlider() {
  var slides = document.querySelectorAll('.slide');
  totalSlides = slides.length;

  if (totalSlides === 0) return;

  crearDots();
  irASlide(0);
  reiniciarIntervalo();
}


// ==================================================
// 3. MENSAJES PERSONALIZADOS / MANIPULACIÓN DEL DOM
//    Muestra mensajes según la hora del día y el idioma
//    seleccionado por el usuario
// ==================================================

// Traducciones disponibles
var traducciones = {
  es: {
    saludos: {
      madrugada: '🌙 ¡Buenas noches, viajero!',
      manana:    '☀ ¡Buenos días, viajero!',
      tarde:     '🌤 ¡Buenas tardes, viajero!',
      noche:     '🌙 ¡Buenas noches, viajero!'
    },
    titulo:    'Descubre la Magia de Colombia',
    subtitulo: 'Desde las montañas de Boyacá hasta las playas del Caribe, cada rincón es una aventura única.',
    cta:       'Explorar Destinos'
  },
  en: {
    saludos: {
      madrugada: '🌙 Good evening, traveler!',
      manana:    '☀ Good morning, traveler!',
      tarde:     '🌤 Good afternoon, traveler!',
      noche:     '🌙 Good evening, traveler!'
    },
    titulo:    'Discover the Magic of Colombia',
    subtitulo: 'From the mountains of Boyacá to the Caribbean beaches, every corner is a unique adventure.',
    cta:       'Explore Destinations'
  },
  fr: {
    saludos: {
      madrugada: '🌙 Bonsoir, voyageur!',
      manana:    '☀ Bonjour, voyageur!',
      tarde:     '🌤 Bon après-midi, voyageur!',
      noche:     '🌙 Bonsoir, voyageur!'
    },
    titulo:    'Découvrez la Magie de la Colombie',
    subtitulo: 'Des montagnes de Boyacá aux plages des Caraïbes, chaque coin est une aventure unique.',
    cta:       'Explorer les Destinations'
  }
};

var idiomaActual = 'es'; // Idioma activo

/**
 * Determina el período del día según la hora actual.
 * @returns {string} 'madrugada' | 'manana' | 'tarde' | 'noche'
 */
function obtenerPeriodoDia() {
  var hora = new Date().getHours();
  if (hora >= 0  && hora < 6)  return 'madrugada';
  if (hora >= 6  && hora < 12) return 'manana';
  if (hora >= 12 && hora < 18) return 'tarde';
  return 'noche';
}

/**
 * Actualiza los textos del Hero según el idioma y la hora del día.
 * Manipula directamente el DOM con getElementById.
 * @param {string} idioma - Código del idioma ('es', 'en', 'fr')
 */
function actualizarHero(idioma) {
  var periodo = obtenerPeriodoDia();
  var textos  = traducciones[idioma];

  if (!textos) return;

  // Actualizar saludo personalizado
  var elSaludo = document.getElementById('mensaje-bienvenida');
  if (elSaludo) {
    elSaludo.textContent = textos.saludos[periodo];
  }

  // Actualizar título principal
  var elTitulo = document.getElementById('hero-titulo');
  if (elTitulo) {
    elTitulo.textContent = textos.titulo;
  }

  // Actualizar subtítulo
  var elSubtitulo = document.getElementById('hero-subtitulo');
  if (elSubtitulo) {
    elSubtitulo.textContent = textos.subtitulo;
  }

  // Actualizar botón CTA
  var elCta = document.getElementById('btn-cta');
  if (elCta) {
    elCta.textContent = textos.cta;
  }

  // Actualizar atributo lang del <html> para accesibilidad
  document.documentElement.setAttribute('lang', idioma);
}

/**
 * Cambia el idioma activo del sitio.
 * Actualiza los textos del DOM y resalta el botón de idioma seleccionado.
 * @param {string} idioma - Código del idioma ('es', 'en', 'fr')
 */
function cambiarIdioma(idioma) {
  idiomaActual = idioma;

  // Actualizar textos dinámicos
  actualizarHero(idioma);

  // Marcar el botón activo y desmarcar los demás
  var botones = document.querySelectorAll('.lang-btn');
  botones.forEach(function (btn) {
    btn.classList.remove('active');
  });

  var btnActivo = document.getElementById('btn-' + idioma);
  if (btnActivo) {
    btnActivo.classList.add('active');
  }
}

/**
 * Inicializa el mensaje de bienvenida al cargar la página,
 * detectando la hora actual y usando el idioma por defecto.
 */
function inicializarMensajeDinamico() {
  actualizarHero(idiomaActual);
}


// ==================================================
// 4. PUNTO DE ENTRADA PRINCIPAL
//    Se ejecuta cuando el DOM está completamente cargado
// ==================================================

document.addEventListener('DOMContentLoaded', function () {

  // Inicializar menús desplegables
  inicializarMenus();

  // Inicializar slider de imágenes
  inicializarSlider();

  // Inicializar mensaje de bienvenida dinámico
  inicializarMensajeDinamico();

  // Consola de verificación (solo para desarrollo)
  console.log('✅ Colombia Viva | Todos los elementos dinámicos inicializados correctamente.');
  console.log('   → Menús desplegables: listos (mouseover / mouseout)');
  console.log('   → Slider de imágenes: activo (setInterval + navegación manual)');
  console.log('   → Mensaje dinámico:   activo (hora = ' + new Date().getHours() + 'h | idioma = ' + idiomaActual + ')');
});
