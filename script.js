/* =========================================================
   HUB-CETIS 72 | CULTURA DIGITAL ACTIVA + OTRAS CON CANDADO (FUTURAS)
========================================================= */

const $ = (id) => document.getElementById(id);

function mostrarToast(mensaje) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = mensaje;
  $('toast-container').appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

/* ================= HORA DISCRETA ALINEADA EN TODOS LOS SITIOS ================= */
function crearBadgeReloj(extraClase = '') {
  const pill = document.createElement('div');
  pill.className = `reloj-discreto ${extraClase}`.trim();
  pill.setAttribute('data-reloj-mx', 'true');
  pill.innerHTML = `
    <span class="punto-vivo"></span>
    <span class="reloj-hora-txt">--:--</span>
    <span class="reloj-lugar-txt">• Veracruz</span>
  `;
  return pill;
}

function iniciarRelojesDiscretos() {
  /* 1. En la barra superior del inicio de sesión */
  const topLogin = document.querySelector('#vista-login .top-right-bar');
  if (topLogin && !topLogin.querySelector('[data-reloj-mx]')) {
    topLogin.prepend(crearBadgeReloj());
  }

  /* 2. En la barra superior derecha de la rueda de materias */
  const vistaMaterias = $('vista-materias');
  if (vistaMaterias && !vistaMaterias.querySelector('[data-reloj-mx]')) {
    const topMaterias = vistaMaterias.querySelector('.top-right-bar');
    if (topMaterias) {
      topMaterias.prepend(crearBadgeReloj());
    }
  }

  /* 3. En la barra de navegación del aula */
  const navDerecha = document.querySelector('#vista-aula .navbar-derecha');
  if (navDerecha && !navDerecha.querySelector('[data-reloj-mx]')) {
    const userPill = navDerecha.querySelector('.user-pill');
    const relojNav = crearBadgeReloj('reloj-navbar');
    if (userPill) {
      navDerecha.insertBefore(relojNav, userPill);
    } else {
      navDerecha.prepend(relojNav);
    }
  }

  const actualizarHoras = () => {
    const ahora = new Date();
    const horaFmt = new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(ahora);

    const fechaCompleta = new Intl.DateTimeFormat('es-MX', {
      timeZone: 'America/Mexico_City',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(ahora);

    document.querySelectorAll('[data-reloj-mx]').forEach((el) => {
      const spanHora = el.querySelector('.reloj-hora-txt');
      if (spanHora) spanHora.textContent = horaFmt;
      el.title = `Veracruz, México • ${fechaCompleta}`;
    });
  };

  actualizarHoras();
  setInterval(actualizarHoras, 1000);
}

/* ================= DECORACIÓN AMBIENTAL SUTIL ================= */
function crearDecoracionAmbiente() {
  ['vista-login', 'vista-materias'].forEach((vistaId) => {
    const vista = $(vistaId);
    if (!vista || vista.querySelector('.decoracion-ambiente')) return;

    const capa = document.createElement('div');
    capa.className = 'decoracion-ambiente';

    for (let i = 0; i < 12; i++) {
      const chispa = document.createElement('span');
      chispa.className = 'chispa-ambiente';
      const tam = 4 + (i % 4) * 3;
      chispa.style.width = `${tam}px`;
      chispa.style.height = `${tam}px`;
      chispa.style.left = `${(i * 7.8 + 4) % 94}%`;
      chispa.style.top = `${(i * 11.3 + 8) % 88}%`;
      chispa.style.setProperty('--dur', `${4.2 + (i % 5) * 0.7}s`);
      chispa.style.setProperty('--delay', `${(i % 6) * 0.45}s`);
      capa.appendChild(chispa);
    }

    vista.prepend(capa);
  });
}

/* ================= EFECTOS VISUALES (XP Y CONFETI) ================= */
function celebrarLogro(textoXP, conConfeti = true) {
  const badge = document.createElement('div');
  badge.className = 'xp-float-badge';
  badge.textContent = textoXP;
  document.body.appendChild(badge);
  setTimeout(() => badge.remove(), 1500);

  if (!conConfeti) return;

  const colores = ['#691c32', '#0b7a5a', '#c89d28', '#132a46', '#1d4370'];
  for (let i = 0; i < 24; i++) {
    const p = document.createElement('span');
    p.className = 'confeti-particula';
    p.style.left = `${45 + (Math.random() - 0.5) * 24}%`;
    p.style.top = '18%';
    p.style.backgroundColor = colores[i % colores.length];
    p.style.setProperty('--dx', `${(Math.random() - 0.5) * 340}px`);
    p.style.setProperty('--dy', `${120 + Math.random() * 220}px`);
    p.style.setProperty('--rot', `${(Math.random() - 0.5) * 720}deg`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}

/* ================= 1. BASE DE DATOS DE LAS 6 MATERIAS ================= */
const materiasLista = [
  {
    id: 'cultura',
    codigo: 'CD',
    nombre: 'Cultura Digital',
    icono: 'fa-laptop-code',
    disponible: true,
    descripcion: 'Ciudadanía digital, huella en la red, verificación de información, licencias Creative Commons e IA ética.',
    lecciones: [
      {
        id: 'CD1', modulo: 'MÓDULO 1', titulo: 'Sociedad de la Información y Brecha Digital',
        meta: 'Lectura • 10 min', objetivos: ['Comprender el impacto de las TIC.', 'Identificar cómo reducir la brecha digital.'],
        subtitulo: 'Conectividad con propósito',
        parrafo: 'La cultura digital implica desarrollar habilidades críticas para aprender, participar y resolver problemas reales mediante la tecnología.',
        ejemplo: '<p><strong>Ejemplo:</strong> Usar plataformas educativas abiertas para aprender programación desde cualquier lugar.</p>',
        conceptos: [{ nombre: 'Brecha Digital', def: 'Desigualdad en el acceso y uso efectivo de las TIC.' }, { nombre: 'Ciudadanía Digital', def: 'Participación ética y segura en entornos virtuales.' }]
      },
      {
        id: 'CD2', modulo: 'MÓDULO 2', titulo: 'Identidad, Huella Digital y Seguridad 2FA',
        meta: 'Lectura • 12 min', objetivos: ['Diferenciar huella digital activa y pasiva.', 'Proteger cuentas con autenticación en dos pasos.'],
        subtitulo: 'Tu rastro en internet',
        parrafo: 'Todo lo que publicas forma tu huella activa, mientras que cookies, IP y metadatos conforman tu huella pasiva. Activar 2FA protege tus cuentas personales.',
        ejemplo: '<p><strong>Consejo:</strong> Desactiva la ubicación GPS antes de subir fotografías a redes públicas.</p>',
        conceptos: [{ nombre: 'Metadatos', def: 'Información oculta en archivos como fecha y ubicación.' }, { nombre: '2FA', def: 'Verificación en dos pasos con código temporal.' }]
      },
      {
        id: 'CD3', modulo: 'MÓDULO 3', titulo: 'Lectura Lateral y Verificación de Fuentes',
        meta: 'Lectura • 11 min', objetivos: ['Detectar noticias falsas antes de compartir.', 'Aplicar contraste de fuentes confiables.'],
        subtitulo: 'Pensamiento crítico ante la infoxicación',
        parrafo: 'Antes de creer una noticia viral, abre nuevas pestañas para investigar quién publica, revisar la fecha original y confirmar en medios oficiales.',
        ejemplo: '<p><strong>Señal de alerta:</strong> Cadenas alarmistas sin autor ni fuente verificable.</p>',
        conceptos: [{ nombre: 'Infoxicación', def: 'Sobrecarga informativa que dificulta distinguir datos reales.' }, { nombre: 'Lectura Lateral', def: 'Validar información buscando referencias externas.' }]
      },
      {
        id: 'CD4', modulo: 'MÓDULO 4', titulo: 'Licencias Creative Commons e IA Ética',
        meta: 'Lectura • 12 min', objetivos: ['Citar obras respetando derechos de autor.', 'Usar IA generativa como apoyo responsable.'],
        subtitulo: 'Creación responsable',
        parrafo: 'Las licencias Creative Commons permiten compartir obras dando crédito al autor (CC BY). Asimismo, la IA debe usarse para comprender temas, no para plagiar.',
        ejemplo: '<p><strong>Buena práctica:</strong> Incluir autor y enlace al usar recursos libres en tus presentaciones.</p>',
        conceptos: [{ nombre: 'Creative Commons', def: 'Licencias abiertas para reutilizar obras legalmente.' }, { nombre: 'Sesgo de IA', def: 'Errores o inclinaciones presentes en modelos entrenados.' }]
      }
    ],
    recursos: [
      { id: 'cd-r1', tipo: 'VIDEO', duracion: '8 min', titulo: 'Algoritmos y Burbujas de Filtro', descripcion: 'Cómo funcionan las recomendaciones en redes.', contenido: '<p>Los algoritmos priorizan contenido similar a tus interacciones previas. Diversifica tus fuentes para evitar sesgos.</p>' },
      { id: 'cd-r2', tipo: 'ACTIVIDAD', duracion: '10 min', titulo: 'Reto: Detector de Fake News', descripcion: 'Pon a prueba tu criterio y gana +50 XP.', contenido: '<p><strong>Caso:</strong> Te llega un mensaje diciendo que cobrarán por usar WhatsApp mañana.</p><br><button type="button" class="btn-verde" onclick="ganarBonusRecurso()">Verificar en fuentes oficiales (+50 XP)</button>' },
      { id: 'cd-r3', tipo: 'GLOSARIO', duracion: '5 min', titulo: 'Diccionario Esencial Digital', descripcion: 'Phishing, metadatos, nube y licencias CC.', contenido: '<p>• <strong>Phishing:</strong> Suplantación para robar claves.<br>• <strong>Cloud:</strong> Almacenamiento accesible en red.</p>' }
    ],
    quiz: [
      { pregunta: '¿Qué es un ejemplo de huella digital pasiva?', opciones: ['Publicar una foto en tu perfil.', 'El registro de cookies e IP al visitar una web.', 'Enviar un correo a tu docente.'], correcta: 1, explicacion: 'La huella pasiva se recopila automáticamente sin acción directa del usuario.' },
      { pregunta: '¿Para qué sirve la verificación en dos pasos (2FA)?', opciones: ['Acelerar el internet.', 'Añadir un segundo código de seguridad a tu cuenta.', 'Borrar fotos antiguas.'], correcta: 1, explicacion: 'Protege tu cuenta incluso si alguien adivina tu contraseña.' },
      { pregunta: '¿Qué exige la licencia Creative Commons CC BY?', opciones: ['Pagar regalías.', 'Dar crédito al autor original.', 'No compartir el archivo.'], correcta: 1, explicacion: 'BY significa Atribución: reconocer siempre al creador.' }
    ]
  },
  {
    id: 'matematicas',
    codigo: 'PM',
    nombre: 'Pensamiento Matemático',
    icono: 'fa-square-root-variable',
    disponible: false,
    descripcion: 'Razonamiento lógico, estadística descriptiva, probabilidad y modelación algebraica.',
    lecciones: [
      { id: 'PM1', modulo: 'UNIDAD 1', titulo: 'Estadística Descriptiva', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'PM2', modulo: 'UNIDAD 2', titulo: 'Ecuaciones Lineales', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'PM3', modulo: 'UNIDAD 3', titulo: 'Probabilidad Básica', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] }
    ],
    recursos: [],
    quiz: []
  },
  {
    id: 'lengua',
    codigo: 'LC',
    nombre: 'Lengua y Comunicación',
    icono: 'fa-book-open-reader',
    disponible: false,
    descripcion: 'Comprensión lectora, estructura argumentativa, reseña crítica y expresión académica.',
    lecciones: [
      { id: 'LC1', modulo: 'BLOQUE 1', titulo: 'El Texto Argumentativo', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'LC2', modulo: 'BLOQUE 2', titulo: 'La Reseña Crítica', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] }
    ],
    recursos: [],
    quiz: []
  },
  {
    id: 'ingles',
    codigo: 'IN',
    nombre: 'Inglés',
    icono: 'fa-earth-americas',
    disponible: false,
    descripcion: 'Estructuras gramaticales esenciales, vocabulario académico y comprensión auditiva y lectora.',
    lecciones: [
      { id: 'IN1', modulo: 'UNIT 1', titulo: 'Simple Present', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'IN2', modulo: 'UNIT 2', titulo: 'Simple Past', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] }
    ],
    recursos: [],
    quiz: []
  },
  {
    id: 'materia',
    codigo: 'MI',
    nombre: 'La Materia y sus Interacciones',
    icono: 'fa-atom',
    disponible: false,
    descripcion: 'Estados de agregación, estructura atómica, tabla periódica y conservación de la energía.',
    lecciones: [
      { id: 'MI1', modulo: 'TEMA 1', titulo: 'Estados de la Materia', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'MI2', modulo: 'TEMA 2', titulo: 'Estructura Atómica', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] }
    ],
    recursos: [],
    quiz: []
  },
  {
    id: 'humanidades',
    codigo: 'HU',
    nombre: 'Humanidades',
    icono: 'fa-landmark',
    disponible: false,
    descripcion: 'Pensamiento crítico, ética ciudadana, convivencia democrática y reflexión filosófica.',
    lecciones: [
      { id: 'HU1', modulo: 'EJE 1', titulo: 'Ética y Responsabilidad Social', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] },
      { id: 'HU2', modulo: 'EJE 2', titulo: 'Pensamiento Crítico', meta: 'Próximamente', objetivos: [], subtitulo: '', parrafo: '', ejemplo: '', conceptos: [] }
    ],
    recursos: [],
    quiz: []
  }
];

/* ================= 2. ESTADO PERSISTENTE POR MATERIA ================= */
const estadoInicial = {
  nombreUsuario: 'Ana López Mendoza',
  materiaActivaId: 'cultura',
  xp: 1200,
  minutosTotales: 265,
  metaDiariaActual: 25,
  metaDiariaTotal: 30,
  metaSemanalHoras: 4.0,
  favoritosIds: ['cd-r1'],
  notificacionesLeidasIds: [],
  minutosSemana: [45, 30, 55, 40, 50, 20, 25],
  progresoMaterias: {
    cultura: { completadas: ['CD1'], leccionIdx: 1, promedio: 9.2 },
    matematicas: { completadas: [], leccionIdx: 0, promedio: 0 },
    lengua: { completadas: [], leccionIdx: 0, promedio: 0 },
    ingles: { completadas: [], leccionIdx: 0, promedio: 0 },
    materia: { completadas: [], leccionIdx: 0, promedio: 0 },
    humanidades: { completadas: [], leccionIdx: 0, promedio: 0 }
  },
  apuntes: [
    { id: 101, materiaId: 'cultura', titulo: 'Huella Digital y Seguridad 2FA', contenido: 'La huella pasiva se recopila mediante cookies e IP. Activar 2FA protege cuentas escolares.', etiquetas: '#seguridad #datos' }
  ]
};

let estadoApp = JSON.parse(localStorage.getItem('hubCetis72_v6')) || structuredClone(estadoInicial);
if (!Array.isArray(estadoApp.notificacionesLeidasIds)) {
  estadoApp.notificacionesLeidasIds = [];
}
if (!materiasLista.some(m => m.id === estadoApp.materiaActivaId && m.disponible)) {
  estadoApp.materiaActivaId = 'cultura';
}

let indiceRueda = 0;
let recursoModalActual = null;
let listaNotificacionesActual = [];

function guardarEstado() {
  localStorage.setItem('hubCetis72_v6', JSON.stringify(estadoApp));
}

function obtenerMateriaActual() {
  return materiasLista.find(m => m.id === estadoApp.materiaActivaId && m.disponible) || materiasLista[0];
}

function obtenerProgresoMateriaActual() {
  const id = obtenerMateriaActual().id;
  if (!estadoApp.progresoMaterias[id]) {
    estadoApp.progresoMaterias[id] = { completadas: [], leccionIdx: 0, promedio: 0 };
  }
  return estadoApp.progresoMaterias[id];
}

/* ================= CENTRO DE NOTIFICACIONES (EN TODO MOMENTO) ================= */
function crearBotonCampana() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-notificaciones tiene-pendientes';
  btn.setAttribute('data-btn-notif', 'true');
  btn.title = 'Notificaciones y actividades pendientes';
  btn.innerHTML = `
    <i class="fa-solid fa-bell"></i>
    <span class="notif-badge-count">0</span>
  `;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    alternarPanelNotificaciones(btn);
  });
  return btn;
}

function iniciarCampanitasNotificaciones() {
  /* 1. Barra superior del Login */
  const topLogin = document.querySelector('#vista-login .top-right-bar');
  if (topLogin && !topLogin.querySelector('[data-btn-notif]')) {
    const relojLogin = topLogin.querySelector('[data-reloj-mx]');
    if (relojLogin) {
      relojLogin.insertAdjacentElement('afterend', crearBotonCampana());
    } else {
      topLogin.prepend(crearBotonCampana());
    }
  }

  /* 2. Barra superior de Selección de Materias */
  const topMaterias = document.querySelector('#vista-materias .top-right-bar');
  if (topMaterias && !topMaterias.querySelector('[data-btn-notif]')) {
    const relojMat = topMaterias.querySelector('[data-reloj-mx]');
    if (relojMat) {
      relojMat.insertAdjacentElement('afterend', crearBotonCampana());
    } else {
      topMaterias.prepend(crearBotonCampana());
    }
  }

  /* 3. Barra de navegación del Aula */
  const navDerecha = document.querySelector('#vista-aula .navbar-derecha');
  if (navDerecha && !navDerecha.querySelector('[data-btn-notif]')) {
    const userPill = navDerecha.querySelector('.user-pill');
    if (userPill) {
      navDerecha.insertBefore(crearBotonCampana(), userPill);
    } else {
      navDerecha.appendChild(crearBotonCampana());
    }
  }

  /* 4. Panel desplegable flotante único */
  if (!$('panel-notificaciones')) {
    const panel = document.createElement('div');
    panel.id = 'panel-notificaciones';
    panel.className = 'panel-notificaciones-flotante oculto';
    panel.innerHTML = `
      <div class="notif-panel-header">
        <div class="notif-panel-titulo">
          <strong>Notificaciones</strong>
          <span id="notif-pill-total" class="notif-pill-contador">0 pendientes</span>
        </div>
        <button type="button" id="btn-marcar-todas-leidas" class="btn-marcar-leidas">
          <i class="fa-solid fa-check-double"></i> Marcar leídas
        </button>
      </div>
      <div id="notif-lista-items" class="notif-lista-items"></div>
      <div class="notif-panel-footer">
        <span>HUB-CETIS 72 • Estado en vivo</span>
        <span id="notif-xp-resumen">0 XP</span>
      </div>
    `;
    panel.addEventListener('click', (e) => e.stopPropagation());
    document.body.appendChild(panel);

    $('btn-marcar-todas-leidas').addEventListener('click', () => {
      listaNotificacionesActual.forEach(n => {
        if (!estadoApp.notificacionesLeidasIds.includes(n.id)) {
          estadoApp.notificacionesLeidasIds.push(n.id);
        }
      });
      guardarEstado();
      actualizarNotificaciones();
      mostrarToast('✓ Notificaciones marcadas como leídas');
    });

    document.addEventListener('click', () => cerrarPanelNotificaciones());
  }

  actualizarNotificaciones();
}

function generarNotificacionesLogicas() {
  const items = [];
  const matActiva = obtenerMateriaActual();
  const progActiva = obtenerProgresoMateriaActual();

  /* 1. Próximo tema pendiente en Cultura Digital */
  const siguienteLecIdx = matActiva.lecciones.findIndex(l => !progActiva.completadas.includes(l.id));
  if (siguienteLecIdx !== -1) {
    const lec = matActiva.lecciones[siguienteLecIdx];
    items.push({
      id: `tema-${lec.id}`,
      tag: 'TEMA PENDIENTE',
      icono: 'fa-book-open',
      titulo: `${matActiva.nombre}: ${lec.modulo}`,
      descripcion: `Falta estudiar "${lec.titulo}" (+150 XP).`,
      irA: { vista: 'aula', materiaId: matActiva.id, seccion: 'sec-leccion', leccionIdx: siguienteLecIdx }
    });
  }

  /* 2. Evaluación / Quiz pendiente de la materia activa */
  if (!progActiva.promedio || progActiva.promedio === 0) {
    items.push({
      id: `quiz-${matActiva.id}`,
      tag: 'EVALUACIÓN',
      icono: 'fa-clipboard-check',
      titulo: `Quiz pendiente en ${matActiva.nombre}`,
      descripcion: `Responde ${matActiva.quiz.length} preguntas para registrar tu calificación.`,
      irA: { vista: 'aula', materiaId: matActiva.id, seccion: 'sec-quiz' }
    });
  }

  /* 3. Meta diaria de estudio */
  const faltanMin = Math.max(0, estadoApp.metaDiariaTotal - estadoApp.metaDiariaActual);
  if (faltanMin > 0) {
    items.push({
      id: `meta-diaria-${faltanMin}`,
      tag: 'META DIARIA',
      icono: 'fa-clock',
      titulo: `Faltan ${faltanMin} min para tu meta de hoy`,
      descripcion: `Llevas ${estadoApp.metaDiariaActual} de ${estadoApp.metaDiariaTotal} minutos estudiados.`,
      irA: { vista: 'aula', materiaId: matActiva.id, seccion: 'sec-temario' }
    });
  }

  /* 4. Estado de apuntes de la materia */
  const notasMat = estadoApp.apuntes.filter(a => a.materiaId === matActiva.id);
  if (notasMat.length === 0) {
    items.push({
      id: `apuntes-vacios-${matActiva.id}`,
      tag: 'APUNTES',
      icono: 'fa-pen-to-square',
      titulo: `Sin notas en ${matActiva.nombre}`,
      descripcion: 'Guarda un resumen rápido mientras estudias para repasar después.',
      irA: { vista: 'aula', materiaId: matActiva.id, seccion: 'sec-apuntes' }
    });
  } else {
    items.push({
      id: `apuntes-ok-${matActiva.id}-${notasMat.length}`,
      tag: 'REPASO',
      icono: 'fa-bookmark',
      titulo: `${notasMat.length} apunte(s) listos en ${matActiva.nombre}`,
      descripcion: `Último: "${notasMat[0].titulo}".`,
      irA: { vista: 'aula', materiaId: matActiva.id, seccion: 'sec-apuntes' }
    });
  }

  /* 5. Aviso sobre asignaturas de futuras versiones */
  const futurasCount = materiasLista.filter(m => !m.disponible).length;
  if (futurasCount > 0) {
    items.push({
      id: `futuras-versiones-${futurasCount}`,
      tag: 'PRÓXIMAMENTE',
      icono: 'fa-lock',
      titulo: `${futurasCount} asignaturas en preparación`,
      descripcion: 'Matemáticas, Lengua, Inglés, Materia y Humanidades llegarán en futuras versiones.',
      irA: { vista: 'materias', materiaId: 'cultura' }
    });
  }

  return items;
}

function actualizarNotificaciones() {
  listaNotificacionesActual = generarNotificacionesLogicas();
  const noLeidas = listaNotificacionesActual.filter(n => !estadoApp.notificacionesLeidasIds.includes(n.id));

  document.querySelectorAll('[data-btn-notif]').forEach(btn => {
    const badge = btn.querySelector('.notif-badge-count');
    btn.classList.toggle('tiene-pendientes', noLeidas.length > 0);
    if (badge) {
      badge.textContent = noLeidas.length;
      badge.classList.toggle('oculto', noLeidas.length === 0);
    }
  });

  const pillTotal = $('notif-pill-total');
  const xpResumen = $('notif-xp-resumen');
  const contLista = $('notif-lista-items');
  if (!contLista) return;

  if (pillTotal) {
    pillTotal.textContent = noLeidas.length > 0
      ? `${noLeidas.length} nueva${noLeidas.length > 1 ? 's' : ''}`
      : 'Al día';
  }
  if (xpResumen) {
    xpResumen.textContent = `${estadoApp.xp.toLocaleString()} XP`;
  }

  contLista.innerHTML = '';
  listaNotificacionesActual.forEach(notif => {
    const esNoLeida = !estadoApp.notificacionesLeidasIds.includes(notif.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `notif-item ${esNoLeida ? 'no-leida' : ''}`;
    btn.innerHTML = `
      <div class="notif-item-icono"><i class="fa-solid ${notif.icono}"></i></div>
      <div class="notif-item-cuerpo">
        <div class="notif-item-top">
          <span class="notif-tag-mini">${notif.tag}</span>
          ${esNoLeida ? '<span class="notif-punto-nuevo" title="Sin leer"></span>' : ''}
        </div>
        <strong>${notif.titulo}</strong>
        <p>${notif.descripcion}</p>
      </div>
    `;
    btn.onclick = () => ejecutarAccionNotificacion(notif);
    contLista.appendChild(btn);
  });
}

function ejecutarAccionNotificacion(notif) {
  if (!estadoApp.notificacionesLeidasIds.includes(notif.id)) {
    estadoApp.notificacionesLeidasIds.push(notif.id);
    guardarEstado();
  }
  cerrarPanelNotificaciones();
  actualizarNotificaciones();

  /* Si está en la pantalla de Login, le invita a entrar primero */
  if ($('vista-login').classList.contains('activa')) {
    mostrarToast('🔐 Inicia sesión o presiona "Datos Demo" para abrir esa actividad');
    const inputCorreo = $('correo');
    if (inputCorreo) inputCorreo.focus();
    return;
  }

  const dest = notif.irA;
  if (!dest) return;

  if (dest.vista === 'materias') {
    const idx = materiasLista.findIndex(m => m.id === dest.materiaId);
    if (idx !== -1) indiceRueda = idx;
    cambiarVista('vista-materias');
    return;
  }

  if (dest.vista === 'aula') {
    if (dest.materiaId && dest.materiaId !== estadoApp.materiaActivaId) {
      estadoApp.materiaActivaId = dest.materiaId;
      guardarEstado();
      reiniciarQuiz(true);
    }
    cambiarVista('vista-aula');
    actualizarTodo();

    if (dest.seccion === 'sec-leccion' && typeof dest.leccionIdx === 'number') {
      abrirLeccion(dest.leccionIdx);
    } else if (dest.seccion) {
      navegarSeccion(dest.seccion);
    }
  }
}

function alternarPanelNotificaciones(btnOrigen) {
  const panel = $('panel-notificaciones');
  if (!panel) return;

  const estabaOculto = panel.classList.contains('oculto');
  cerrarPanelNotificaciones();

  if (estabaOculto) {
    actualizarNotificaciones();
    const rect = btnOrigen.getBoundingClientRect();
    panel.style.top = `${Math.round(rect.bottom + 10)}px`;
    panel.style.right = `${Math.max(14, Math.round(window.innerWidth - rect.right))}px`;
    panel.classList.remove('oculto');
    btnOrigen.classList.add('abierto');
  }
}

function cerrarPanelNotificaciones() {
  const panel = $('panel-notificaciones');
  if (panel) panel.classList.add('oculto');
  document.querySelectorAll('[data-btn-notif]').forEach(b => b.classList.remove('abierto'));
}

/* ================= 3. NAVEGACIÓN Y RUEDITA MANUAL DE MATERIAS ================= */
function cambiarVista(idVista) {
  cerrarPanelNotificaciones();
  document.querySelectorAll('.vista').forEach(v => {
    v.classList.remove('activa');
    v.classList.add('oculta');
    v.style.display = 'none';
  });
  const vista = $(idVista);
  vista.classList.remove('oculta');
  vista.classList.add('activa');
  vista.style.display = '';

  if (idVista === 'vista-materias') {
    renderizarRuedaMaterias(true);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Rueda manual: Cultura Digital disponible y las demás con candadito para versiones futuras */
function renderizarRuedaMaterias(activarDestello = false) {
  const track = $('rueda-track');
  const dots = $('rueda-dots');
  const total = materiasLista.length;

  if (track.children.length !== total) {
    track.innerHTML = '';
    dots.innerHTML = '';

    materiasLista.forEach((mat, i) => {
      const card = document.createElement('div');
      card.className = `rueda-item ${mat.disponible ? '' : 'bloqueada'}`.trim();
      card.innerHTML = `
        ${mat.disponible ? '' : '<div class="candado-badge" title="Disponible en versiones futuras"><i class="fa-solid fa-lock"></i></div>'}
        <div class="rueda-item-icono"><i class="fa-solid ${mat.icono}"></i></div>
        <h3>${mat.nombre}</h3>
        <span>${mat.disponible
          ? `${mat.lecciones.length} temas disponibles`
          : '<i class="fa-solid fa-lock"></i> Versiones futuras'}</span>
      `;
      card.onclick = () => {
        if (dragMoved) {
          dragMoved = false;
          return;
        }
        if (i === indiceRueda) {
          entrarMateriaSeleccionada();
        } else {
          indiceRueda = i;
          renderizarRuedaMaterias(true);
        }
      };
      track.appendChild(card);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'rueda-dot';
      dot.onclick = () => {
        indiceRueda = i;
        renderizarRuedaMaterias(true);
      };
      dots.appendChild(dot);
    });
  }

  materiasLista.forEach((mat, i) => {
    const card = track.children[i];
    const dot = dots.children[i];

    let diff = (i - indiceRueda) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const prevDiff = card.dataset.prevDiff !== undefined ? Number(card.dataset.prevDiff) : diff;
    card.dataset.prevDiff = diff;

    const esCentro = diff === 0;
    const x = diff * 215;
    const y = Math.abs(diff) * 26;
    const rot = diff * 8;
    const scale = esCentro ? 1.06 : Math.max(0.76, 1 - Math.abs(diff) * 0.14);
    const opacity = Math.abs(diff) > 2 ? 0 : (esCentro ? 1 : 0.78 - Math.abs(diff) * 0.15);

    if (Math.abs(diff - prevDiff) > 3) {
      card.style.transition = 'none';
      card.style.opacity = '0';
      card.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`;
      void card.offsetWidth;
      card.style.transition = '';
    }

    card.classList.toggle('centro', esCentro);
    dot.classList.toggle('activo', esCentro);

    if (activarDestello && esCentro) {
      card.classList.remove('brillo-paso');
      void card.offsetWidth;
      card.classList.add('brillo-paso');
    } else if (!esCentro) {
      card.classList.remove('brillo-paso');
    }

    card.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`;
    card.style.opacity = opacity;
    card.style.zIndex = 20 - Math.abs(diff);
    card.style.pointerEvents = Math.abs(diff) > 2 ? 'none' : 'auto';
  });

  const seleccionada = materiasLista[indiceRueda];
  const detalleCard = document.querySelector('.rueda-detalle-card');
  detalleCard.classList.remove('cambio-materia', 'sacudir');
  void detalleCard.offsetWidth;
  detalleCard.classList.add('cambio-materia');

  const btnEntrar = $('btn-entrar-materia');

  if (seleccionada.disponible) {
    $('rueda-tag').innerHTML = `ASIGNATURA ACTIVA • ${seleccionada.lecciones.length} TEMAS`;
    $('rueda-titulo').textContent = seleccionada.nombre;
    $('rueda-desc').textContent = seleccionada.descripcion;
    btnEntrar.className = 'btn-verde btn-entrar-rueda';
    btnEntrar.innerHTML = `Entrar a ${seleccionada.nombre} <i class="fa-solid fa-arrow-right"></i>`;
  } else {
    $('rueda-tag').innerHTML = `<i class="fa-solid fa-lock"></i> BLOQUEADA • VERSIONES FUTURAS`;
    $('rueda-titulo').textContent = seleccionada.nombre;
    $('rueda-desc').textContent = `${seleccionada.descripcion} Esta asignatura estará disponible en futuras versiones de Hub-Cetis 72.`;
    btnEntrar.className = 'btn-bloqueada btn-entrar-rueda';
    btnEntrar.innerHTML = `<i class="fa-solid fa-lock"></i> Disponible en versiones futuras`;
  }
}

function girarRueda(direccion) {
  const total = materiasLista.length;
  indiceRueda = (indiceRueda + direccion + total) % total;
  renderizarRuedaMaterias(true);
}

/* Soporte para girar arrastrando con mouse o dedo (Drag & Swipe) */
const ruedaWrapper = $('rueda-wrapper');
let isDragging = false;
let dragStartX = 0;
let dragMoved = false;

ruedaWrapper.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.rueda-flecha')) return;
  isDragging = true;
  dragMoved = false;
  dragStartX = e.clientX;
  ruedaWrapper.classList.add('arrastrando');
});

window.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - dragStartX;
  if (Math.abs(deltaX) > 42) {
    dragMoved = true;
    girarRueda(deltaX < 0 ? 1 : -1);
    dragStartX = e.clientX;
  }
});

window.addEventListener('pointerup', () => {
  if (!isDragging) return;
  isDragging = false;
  ruedaWrapper.classList.remove('arrastrando');
  setTimeout(() => { dragMoved = false; }, 60);
});

/* Rueda del ratón */
ruedaWrapper.addEventListener('wheel', (e) => {
  e.preventDefault();
  girarRueda(e.deltaY > 0 ? 1 : -1);
}, { passive: false });

/* Flechas del teclado izquierda y derecha */
document.addEventListener('keydown', (e) => {
  if (!$('vista-materias').classList.contains('activa')) return;
  if (e.key === 'ArrowRight') girarRueda(1);
  if (e.key === 'ArrowLeft') girarRueda(-1);
});

function entrarMateriaSeleccionada() {
  const elegida = materiasLista[indiceRueda];

  if (!elegida.disponible) {
    const detalleCard = document.querySelector('.rueda-detalle-card');
    if (detalleCard) {
      detalleCard.classList.remove('sacudir', 'cambio-materia');
      void detalleCard.offsetWidth;
      detalleCard.classList.add('sacudir');
    }
    mostrarToast(`🔒 "${elegida.nombre}" estará disponible en versiones futuras`);
    return;
  }

  estadoApp.materiaActivaId = elegida.id;
  guardarEstado();
  reiniciarQuiz(true);
  cambiarVista('vista-aula');
  navegarSeccion('sec-inicio');
  actualizarTodo();
  mostrarToast(`📚 Materia abierta: ${elegida.nombre}`);
}

/* Control estricto: oculta TODAS las secciones y deja visible solo UNA */
function navegarSeccion(idSeccion) {
  cerrarPanelNotificaciones();
  document.querySelectorAll('.seccion-aula').forEach(sec => {
    sec.classList.remove('activa');
    sec.classList.add('oculta');
    sec.style.display = 'none';
  });

  const destino = $(idSeccion);
  destino.classList.remove('oculta');
  destino.classList.add('activa');
  destino.style.display = 'block';

  const tabActiva = idSeccion === 'sec-leccion' ? 'sec-temario' : idSeccion;
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sec === tabActiva);
  });

  document.querySelector('.user-pill').classList.toggle('active', idSeccion === 'sec-perfil');
  cerrarBusqueda();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (idSeccion === 'sec-perfil') actualizarPerfil();
  if (idSeccion === 'sec-quiz') iniciarTemporizadorQuiz();
  else pausarTemporizadorQuiz();
}

/* ================= 4. LOGIN Y CIERRE DE SESIÓN ================= */
function llenarDemo() {
  $('correo').value = 'ana.lopez@dgeti.sems.gob.mx';
  $('matricula').value = '243072009812';
  $('password').value = 'CulturaDigital2026';
  $('telefono').value = '9221234567';
  $('usuario').value = 'Ana López Mendoza';
  mostrarToast('✨ Datos listos. Presiona EXPLORAR');
}

$('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = $('usuario').value.trim();
  if (nombre) estadoApp.nombreUsuario = nombre;
  guardarEstado();
  actualizarTodo();

  const btn = $('btnExplorar');
  const pantalla = document.querySelector('.pantalla-login');
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ENTRANDO...';
  btn.disabled = true;

  setTimeout(() => pantalla.classList.add('saliendo'), 300);
  setTimeout(() => {
    cambiarVista('vista-materias');
    pantalla.classList.remove('saliendo');
    btn.innerHTML = 'EXPLORAR';
    btn.disabled = false;
  }, 650);
});

$('btnLimpiar').addEventListener('click', () => {
  const tarjeta = document.querySelector('.tarjeta-datos');
  tarjeta.classList.remove('sacudir');
  void tarjeta.offsetWidth;
  tarjeta.classList.add('sacudir');
  $('loginForm').reset();
});

$('btnSalir').addEventListener('click', () => {
  $('loginForm').reset();
  mostrarToast('Formulario reiniciado.');
});

function cerrarSesion() {
  pausarTemporizadorQuiz();
  $('loginForm').reset();
  cambiarVista('vista-login');
  mostrarToast('Sesión cerrada.');
}

/* ================= 5. BUSCADOR Y RECURSOS ================= */
$('buscadorGlobal').addEventListener('input', (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) return cerrarBusqueda();

  const mat = obtenerMateriaActual();
  const encontrados = [];

  mat.lecciones.forEach((l, idx) => {
    if (l.titulo.toLowerCase().includes(q) || l.parrafo.toLowerCase().includes(q)) {
      encontrados.push({ tag: 'TEMA', titulo: l.titulo, ir: () => abrirLeccion(idx) });
    }
  });

  mat.recursos.forEach(r => {
    if (r.titulo.toLowerCase().includes(q) || r.descripcion.toLowerCase().includes(q)) {
      encontrados.push({ tag: r.tipo, titulo: r.titulo, ir: () => abrirRecursoPorId(r.id) });
    }
  });

  estadoApp.apuntes
    .filter(a => a.materiaId === mat.id)
    .forEach(a => {
      if (a.titulo.toLowerCase().includes(q) || a.contenido.toLowerCase().includes(q)) {
        encontrados.push({ tag: 'APUNTE', titulo: a.titulo, ir: () => navegarSeccion('sec-apuntes') });
      }
    });

  const cont = $('lista-resultados-busqueda');
  cont.innerHTML = encontrados.length ? '' : '<p style="font-size:0.8rem; color:#64748b;">Sin coincidencias en esta materia.</p>';

  encontrados.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'item-busqueda';
    btn.innerHTML = `<span class="badge-tipo">${item.tag}</span><strong style="display:block; margin-top:4px; font-size:0.8rem;">${item.titulo}</strong>`;
    btn.onclick = item.ir;
    cont.appendChild(btn);
  });

  $('panel-busqueda').classList.remove('oculto');
});

function cerrarBusqueda() {
  $('panel-busqueda').classList.add('oculto');
}

function renderizarCatalogo(filtro = 'todos') {
  const mat = obtenerMateriaActual();
  const grid = $('grid-recursos');
  grid.innerHTML = '';

  const lista = filtro === 'todos' ? mat.recursos : mat.recursos.filter(r => r.tipo === filtro);
  $('kpi-recursos').textContent = `${mat.recursos.length} materiales disponibles`;

  lista.forEach(rec => {
    const esFav = estadoApp.favoritosIds.includes(rec.id) ? '★ ' : '';
    const card = document.createElement('article');
    card.className = 'recurso-card';
    card.innerHTML = `
      <div>
        <div class="rec-top">
          <span class="badge-tipo">${rec.tipo}</span>
          <span class="rec-duracion">${rec.duracion}</span>
        </div>
        <h3>${esFav}${rec.titulo}</h3>
        <p>${rec.descripcion}</p>
      </div>
      <div class="rec-bottom">
        <span>${mat.nombre}</span>
        <button type="button" class="link-verde" onclick="abrirRecursoPorId('${rec.id}')">Abrir &gt;</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

$('filtros-catalogo').addEventListener('click', (e) => {
  if (!e.target.classList.contains('filtro-pill')) return;
  document.querySelectorAll('.filtro-pill').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  renderizarCatalogo(e.target.dataset.filtro);
});

function abrirRecursoPorId(id) {
  const mat = obtenerMateriaActual();
  const rec = mat.recursos.find(r => r.id === id);
  if (!rec) return;

  recursoModalActual = rec;
  $('modal-rec-tipo').textContent = rec.tipo;
  $('modal-rec-titulo').textContent = rec.titulo;
  $('modal-rec-meta').textContent = `${mat.nombre} • ${rec.duracion}`;
  $('modal-rec-cuerpo').innerHTML = rec.contenido;

  actualizarBotonFavoritoModal();
  $('modal-recurso').classList.remove('oculto');
}

function actualizarBotonFavoritoModal() {
  if (!recursoModalActual) return;
  const esFav = estadoApp.favoritosIds.includes(recursoModalActual.id);
  $('btn-fav-modal').innerHTML = esFav
    ? '<i class="fa-solid fa-star" style="color:#c89d28;"></i> En Favoritos'
    : '<i class="fa-regular fa-star"></i> Favorito';
}

function alternarFavoritoModal() {
  if (!recursoModalActual) return;
  const id = recursoModalActual.id;
  if (estadoApp.favoritosIds.includes(id)) {
    estadoApp.favoritosIds = estadoApp.favoritosIds.filter(f => f !== id);
    mostrarToast('Quitado de favoritos');
  } else {
    estadoApp.favoritosIds.push(id);
    mostrarToast('⭐ Agregado a favoritos');
  }
  guardarEstado();
  actualizarBotonFavoritoModal();
  renderizarCatalogo();
  renderizarApuntesYFavoritos();
  actualizarNotificaciones();
}

function cerrarModalRecurso() {
  $('modal-recurso').classList.add('oculto');
}

function ganarBonusRecurso() {
  estadoApp.xp += 50;
  sumarTiempoEstudio(5);
  guardarEstado();
  actualizarTodo();
  cerrarModalRecurso();
  celebrarLogro('+50 XP', true);
  mostrarToast('🎉 ¡Excelente! Ganaste +50 XP');
}

/* ================= 6. TEMARIO Y LECCIÓN ÚNICA ================= */
function renderizarTemarioYLeccion() {
  const mat = obtenerMateriaActual();
  const prog = obtenerProgresoMateriaActual();

  $('nav-materia-badge').textContent = mat.codigo;
  $('nav-materia-nombre').textContent = mat.nombre;
  $('materia-banner-nombre').textContent = mat.nombre;
  $('temario-materia-nombre').textContent = mat.nombre;

  const total = mat.lecciones.length;
  const hechas = prog.completadas.length;
  const pct = Math.round((hechas / total) * 100);

  $('global-pct').textContent = `${pct}%`;
  $('global-barra').style.width = `${pct}%`;
  $('kpi-modulos').textContent = `${hechas} / ${total} temas completados`;
  $('kpi-quiz-estado').textContent = prog.promedio > 0 ? `Calificación: ${prog.promedio} / 10` : 'Evaluación pendiente';

  $('lista-temario-cards').innerHTML = mat.lecciones.map((lec, idx) => {
    const lista = prog.completadas.includes(lec.id);
    return `
      <button type="button" class="tema-card-item" onclick="abrirLeccion(${idx})">
        <div class="tema-card-info">
          <span>${lec.modulo}</span>
          <h3>${lec.titulo}</h3>
          <p>${lec.meta}</p>
        </div>
        <div class="tema-estado-pill ${lista ? 'completado' : ''}">
          ${lista ? '✔ Completado' : 'Abrir tema →'}
        </div>
      </button>
    `;
  }).join('');

  const idx = Math.min(prog.leccionIdx, total - 1);
  const lec = mat.lecciones[idx];

  $('estudio-modulo-badge').textContent = `${mat.nombre.toUpperCase()} • ${lec.modulo}`;
  $('estudio-titulo-principal').textContent = lec.titulo;
  $('estudio-meta-info').textContent = lec.meta;
  $('estudio-subtitulo').textContent = lec.subtitulo;
  $('estudio-parrafo').textContent = lec.parrafo;
  $('estudio-ejemplo').innerHTML = lec.ejemplo;
  $('estudio-objetivos').innerHTML = lec.objetivos.map(o => `<li>${o}</li>`).join('');

  $('estudio-conceptos').innerHTML = lec.conceptos.map(c => `
    <div class="concepto-item">
      <strong>${c.nombre}</strong>
      <span>${c.def}</span>
    </div>
  `).join('');
}

function abrirLeccion(idx) {
  const prog = obtenerProgresoMateriaActual();
  prog.leccionIdx = idx;
  guardarEstado();
  renderizarTemarioYLeccion();
  navegarSeccion('sec-leccion');
}

function abrirLeccionActual() {
  const prog = obtenerProgresoMateriaActual();
  abrirLeccion(prog.leccionIdx || 0);
}

function completarLeccionActual() {
  const mat = obtenerMateriaActual();
  const prog = obtenerProgresoMateriaActual();
  const lec = mat.lecciones[prog.leccionIdx];

  if (!prog.completadas.includes(lec.id)) {
    prog.completadas.push(lec.id);
    estadoApp.xp += 150;
    sumarTiempoEstudio(10);
    celebrarLogro('+150 XP', true);
    mostrarToast('🎉 ¡Tema completado! +150 XP');
  }

  if (prog.leccionIdx < mat.lecciones.length - 1) {
    prog.leccionIdx += 1;
    guardarEstado();
    actualizarTodo();
    navegarSeccion('sec-temario');
  } else {
    guardarEstado();
    actualizarTodo();
    mostrarToast('🏆 ¡Terminaste todos los temas! Vamos al Quiz.');
    navegarSeccion('sec-quiz');
  }
}

function sumarTiempoEstudio(minutos) {
  estadoApp.minutosTotales += minutos;
  estadoApp.metaDiariaActual = Math.min(estadoApp.metaDiariaTotal, estadoApp.metaDiariaActual + minutos);
  estadoApp.minutosSemana[6] += minutos;
}

/* ================= 7. APUNTES Y FAVORITOS SEPARADOS ================= */
function cambiarSubtabApuntes(tab) {
  const esNotas = tab === 'notas';
  $('subtab-notas').classList.toggle('active', esNotas);
  $('subtab-favoritos').classList.toggle('active', !esNotas);
  $('vista-subtab-notas').classList.toggle('oculto', !esNotas);
  $('vista-subtab-favoritos').classList.toggle('oculto', esNotas);
}

function renderizarApuntesYFavoritos() {
  const mat = obtenerMateriaActual();
  const apuntesMateria = estadoApp.apuntes.filter(a => a.materiaId === mat.id);
  const favs = mat.recursos.filter(r => estadoApp.favoritosIds.includes(r.id));

  $('contador-notas').textContent = apuntesMateria.length;
  $('contador-favoritos').textContent = favs.length;
  $('kpi-apuntes').textContent = `${apuntesMateria.length} notas • ${favs.length} favoritos`;

  $('vista-subtab-notas').innerHTML = apuntesMateria.length
    ? apuntesMateria.map(apunte => `
        <article class="apunte-card">
          <div class="apunte-top">
            <span class="apunte-meta">${mat.nombre.toUpperCase()}</span>
            <div class="apunte-acciones">
              <button type="button" onclick="editarApunte(${apunte.id})"><i class="fa-solid fa-pen"></i></button>
              <button type="button" onclick="eliminarApunte(${apunte.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
          </div>
          <h3>${apunte.titulo}</h3>
          <p>${apunte.contenido}</p>
          <div class="apunte-tags">${apunte.etiquetas}</div>
        </article>
      `).join('')
    : `<div class="card-blanca" style="grid-column: 1 / -1;"><p style="font-size:0.86rem; color:#64748b;">Aún no tienes notas guardadas en <strong>${mat.nombre}</strong>. Presiona <strong>+ Nueva Nota</strong> arriba para crear una.</p></div>`;

  $('vista-subtab-favoritos').innerHTML = favs.length
    ? favs.map(f => `
        <article class="apunte-card" style="cursor:pointer;" onclick="abrirRecursoPorId('${f.id}')">
          <div class="apunte-top">
            <span class="apunte-meta">⭐ ${f.tipo}</span>
            <span class="texto-gris-peq">${f.duracion}</span>
          </div>
          <h3>${f.titulo}</h3>
          <p>${f.descripcion}</p>
        </article>
      `).join('')
    : `<div class="card-blanca" style="grid-column: 1 / -1;"><p style="font-size:0.86rem; color:#64748b;">No has marcado recursos como favoritos en <strong>${mat.nombre}</strong>.</p></div>`;
}

function abrirModalNuevaNota() {
  $('modal-nueva-nota').classList.remove('oculto');
}

function cerrarModalNuevaNota() {
  $('modal-nueva-nota').classList.add('oculto');
}

$('formNotaRapida').addEventListener('submit', (e) => {
  e.preventDefault();
  const mat = obtenerMateriaActual();
  estadoApp.apuntes.unshift({
    id: Date.now(),
    materiaId: mat.id,
    titulo: $('nota-titulo').value.trim(),
    contenido: $('nota-contenido').value.trim(),
    etiquetas: $('nota-etiquetas').value.trim() || '#apunte'
  });
  guardarEstado();
  renderizarApuntesYFavoritos();
  actualizarNotificaciones();
  e.target.reset();
  cerrarModalNuevaNota();
  cambiarSubtabApuntes('notas');
  mostrarToast(`📝 Nota guardada en ${mat.nombre}`);
});

function guardarLeccionEnApuntes() {
  const mat = obtenerMateriaActual();
  const prog = obtenerProgresoMateriaActual();
  const lec = mat.lecciones[prog.leccionIdx];

  estadoApp.apuntes.unshift({
    id: Date.now(),
    materiaId: mat.id,
    titulo: lec.titulo,
    contenido: lec.parrafo,
    etiquetas: '#estudio'
  });
  guardarEstado();
  renderizarApuntesYFavoritos();
  actualizarNotificaciones();
  mostrarToast(`✅ Guardado en apuntes de ${mat.nombre}`);
}

function guardarRecursoEnApuntes() {
  if (!recursoModalActual) return;
  const mat = obtenerMateriaActual();
  estadoApp.apuntes.unshift({
    id: Date.now(),
    materiaId: mat.id,
    titulo: recursoModalActual.titulo,
    contenido: recursoModalActual.descripcion,
    etiquetas: `#${recursoModalActual.tipo.toLowerCase()}`
  });
  guardarEstado();
  renderizarApuntesYFavoritos();
  actualizarNotificaciones();
  cerrarModalRecurso();
  mostrarToast(`📌 Guardado en apuntes de ${mat.nombre}`);
}

function editarApunte(id) {
  const apunte = estadoApp.apuntes.find(a => a.id === id);
  if (!apunte) return;
  const nuevo = prompt('Edita tu nota:', apunte.contenido);
  if (nuevo && nuevo.trim()) {
    apunte.contenido = nuevo.trim();
    guardarEstado();
    renderizarApuntesYFavoritos();
    actualizarNotificaciones();
    mostrarToast('✏️ Nota actualizada');
  }
}

function eliminarApunte(id) {
  estadoApp.apuntes = estadoApp.apuntes.filter(a => a.id !== id);
  guardarEstado();
  renderizarApuntesYFavoritos();
  actualizarNotificaciones();
  mostrarToast('🗑️ Nota eliminada');
}

/* ================= 8. QUIZ CENTRADO ÚNICO ================= */
let estadoQuiz = { actual: 0, respuestas: [], segundos: 300, timer: null };

function iniciarTemporizadorQuiz() {
  if (estadoQuiz.timer) return;
  estadoQuiz.timer = setInterval(() => {
    if (estadoQuiz.segundos > 0) {
      estadoQuiz.segundos -= 1;
      const m = String(Math.floor(estadoQuiz.segundos / 60)).padStart(2, '0');
      const s = String(estadoQuiz.segundos % 60).padStart(2, '0');
      $('quiz-timer').textContent = `${m}:${s} min`;
    }
  }, 1000);
}

function pausarTemporizadorQuiz() {
  clearInterval(estadoQuiz.timer);
  estadoQuiz.timer = null;
}

function renderizarQuiz(animarRespuesta = false) {
  const preguntas = obtenerMateriaActual().quiz;
  if (estadoQuiz.respuestas.length !== preguntas.length) {
    estadoQuiz.respuestas = Array(preguntas.length).fill(null);
    estadoQuiz.actual = 0;
  }

  const idx = estadoQuiz.actual;
  const item = preguntas[idx];
  const resp = estadoQuiz.respuestas[idx];
  const letras = ['A', 'B', 'C', 'D'];

  $('quiz-progreso-texto').textContent = `Pregunta ${idx + 1} de ${preguntas.length}`;
  $('quiz-pregunta-texto').textContent = item.pregunta;

  const opcionesDiv = $('quiz-opciones');
  opcionesDiv.innerHTML = '';

  item.opciones.forEach((texto, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opcion-btn';
    if (resp !== null) {
      btn.disabled = true;
      if (i === item.correcta) {
        btn.classList.add('correcta');
        if (animarRespuesta && resp === i) btn.classList.add('anim-acierto');
      } else if (i === resp) {
        btn.classList.add('incorrecta');
        if (animarRespuesta) btn.classList.add('anim-error');
      }
    } else {
      btn.style.animation = `entradaCascada 0.35s ease ${i * 0.06}s both`;
    }
    btn.innerHTML = `<span class="opcion-letra">${letras[i]}</span><span>${texto}</span>`;
    btn.onclick = () => responderPregunta(i);
    opcionesDiv.appendChild(btn);
  });

  const fbBox = $('quiz-feedback-box');
  if (resp === null) {
    fbBox.classList.add('oculto');
    $('btn-siguiente-pregunta').disabled = true;
  } else {
    const acierto = resp === item.correcta;
    fbBox.classList.remove('oculto');
    fbBox.className = `feedback-inline ${acierto ? 'correcto' : 'incorrecto'}`;
    $('feedback-titulo').textContent = acierto ? '✅ ¡Respuesta correcta!' : '❌ Respuesta incorrecta';
    $('feedback-texto').textContent = item.explicacion;
    $('btn-siguiente-pregunta').disabled = false;
  }

  const mapaDiv = $('quiz-mapa');
  mapaDiv.innerHTML = '';
  let aciertos = 0;

  preguntas.forEach((p, i) => {
    if (estadoQuiz.respuestas[i] === p.correcta) aciertos += 1;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'num-mapa';
    if (i === idx) b.classList.add('actual');
    else if (estadoQuiz.respuestas[i] !== null) b.classList.add(estadoQuiz.respuestas[i] === p.correcta ? 'bien' : 'mal');
    b.textContent = i + 1;
    b.onclick = () => { estadoQuiz.actual = i; renderizarQuiz(); };
    mapaDiv.appendChild(b);
  });

  $('quiz-puntaje').textContent = `${aciertos * 10} / ${preguntas.length * 10} pts`;
  $('btn-siguiente-pregunta').innerHTML = idx === preguntas.length - 1
    ? 'Finalizar Quiz <i class="fa-solid fa-check"></i>'
    : 'Siguiente <i class="fa-solid fa-chevron-right"></i>';
}

function responderPregunta(i) {
  if (estadoQuiz.respuestas[estadoQuiz.actual] !== null) return;
  estadoQuiz.respuestas[estadoQuiz.actual] = i;
  if (i === obtenerMateriaActual().quiz[estadoQuiz.actual].correcta) {
    estadoApp.xp += 50;
    guardarEstado();
    actualizarPerfil();
    actualizarNotificaciones();
    celebrarLogro('+50 XP', false);
  }
  renderizarQuiz(true);
}

function siguientePregunta() {
  const preguntas = obtenerMateriaActual().quiz;
  if (estadoQuiz.actual < preguntas.length - 1) {
    estadoQuiz.actual += 1;
    renderizarQuiz();
  } else {
    const aciertos = preguntas.filter((p, i) => estadoQuiz.respuestas[i] === p.correcta).length;
    const calif = Number(((aciertos / preguntas.length) * 10).toFixed(1));
    obtenerProgresoMateriaActual().promedio = calif;
    sumarTiempoEstudio(5);
    guardarEstado();
    actualizarTodo();
    if (calif >= 8) celebrarLogro(`🏆 ${calif} / 10`, true);
    mostrarToast(`🏆 Calificación obtenida: ${calif} / 10`);
    navegarSeccion('sec-inicio');
  }
}

function reiniciarQuiz(silencioso = false) {
  const total = obtenerMateriaActual().quiz.length;
  estadoQuiz.actual = 0;
  estadoQuiz.respuestas = Array(total).fill(null);
  estadoQuiz.segundos = 300;
  renderizarQuiz();
  if (!silencioso) mostrarToast('🔄 Evaluación reiniciada');
}

/* ================= 9. PERFIL CON SUB-PESTAÑAS ================= */
function cambiarSubtabPerfil(tab) {
  const esAct = tab === 'actividad';
  $('subtab-actividad').classList.toggle('active', esAct);
  $('subtab-insignias').classList.toggle('active', !esAct);
  $('vista-perfil-actividad').classList.toggle('oculto', !esAct);
  $('vista-perfil-insignias').classList.toggle('oculto', esAct);
  if (esAct) actualizarPerfil();
}

function actualizarPerfil() {
  const partes = estadoApp.nombreUsuario.split(' ');
  const iniciales = ((partes[0]?.[0] || 'A') + (partes[1]?.[0] || 'L')).toUpperCase();

  $('saludo-nombre').textContent = partes[0] || 'Estudiante';
  $('avatar-iniciales').textContent = iniciales;
  $('perfil-avatar-grande').textContent = iniciales;
  $('perfil-nombre-completo').textContent = estadoApp.nombreUsuario;

  $('inicio-xp').textContent = `${estadoApp.xp.toLocaleString()} XP`;
  $('meta-diaria-texto').textContent = `${estadoApp.metaDiariaActual}/${estadoApp.metaDiariaTotal} min`;
  $('perfil-xp').textContent = `${estadoApp.xp.toLocaleString()} XP`;

  const horas = Math.floor(estadoApp.minutosTotales / 60);
  const mins = estadoApp.minutosTotales % 60;
  $('perfil-tiempo-total').textContent = `${horas}h ${mins}m`;

  const prog = obtenerProgresoMateriaActual();
  $('perfil-evals').textContent = prog.promedio > 0 ? `${prog.promedio} / 10` : 'Sin intentos';

  const horasSemana = (estadoApp.minutosSemana.reduce((a, b) => a + b, 0) / 60).toFixed(1);
  $('meta-semanal-badge').textContent = `META: ${horasSemana} / ${Number(estadoApp.metaSemanalHoras).toFixed(1)} HRS`;

  const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  const maxMin = Math.max(60, ...estadoApp.minutosSemana);

  $('chart-semanal').innerHTML = estadoApp.minutosSemana.map((min, i) => `
    <div class="barra-dia-col">
      <span class="barra-dia-valor">${min}m</span>
      <div class="barra-dia-fondo">
        <div class="barra-dia-fill" data-altura="${Math.round((min / maxMin) * 100)}%" style="height: 0%; background: ${i === 6 ? '#691c32' : '#0b7a5a'};"></div>
      </div>
      <span class="barra-dia-nombre">${dias[i]}</span>
    </div>
  `).join('');

  requestAnimationFrame(() => {
    setTimeout(() => {
      document.querySelectorAll('.barra-dia-fill').forEach(barra => {
        barra.style.height = barra.dataset.altura;
      });
    }, 60);
  });

  const insignias = [
    { tag: '1000 XP', titulo: 'Buen Inicio', desc: 'Alcanza 1,000 XP', activa: estadoApp.xp >= 1000 },
    { tag: 'NOTAS', titulo: 'Organizado', desc: 'Guarda 3 o más apuntes', activa: estadoApp.apuntes.length >= 3 },
    { tag: '1500 XP', titulo: 'Dedicación', desc: 'Alcanza 1,500 XP', activa: estadoApp.xp >= 1500 }
  ];

  $('grid-insignias').innerHTML = insignias.map(ins => `
    <div class="insignia-card ${ins.activa ? '' : 'bloqueada'}">
      <span class="insig-tag">${ins.tag}</span>
      <strong>${ins.titulo}</strong>
      <p>${ins.desc}</p>
    </div>
  `).join('');
}

function abrirModalMetas() {
  $('input-meta-diaria').value = estadoApp.metaDiariaTotal;
  $('input-meta-semanal').value = estadoApp.metaSemanalHoras;
  $('modal-metas').classList.remove('oculto');
}

function cerrarModalMetas() {
  $('modal-metas').classList.add('oculto');
}

$('formMetas').addEventListener('submit', (e) => {
  e.preventDefault();
  estadoApp.metaDiariaTotal = Number($('input-meta-diaria').value);
  estadoApp.metaSemanalHoras = Number($('input-meta-semanal').value);
  guardarEstado();
  actualizarPerfil();
  actualizarNotificaciones();
  cerrarModalMetas();
  mostrarToast('🎯 Metas guardadas');
});

function reiniciarProgresoTotal() {
  if (!confirm('¿Restaurar progreso inicial?')) return;
  estadoApp = structuredClone(estadoInicial);
  guardarEstado();
  reiniciarQuiz(true);
  actualizarTodo();
  mostrarToast('✨ Datos restaurados');
}

/* ================= INICIALIZACIÓN ================= */
function actualizarTodo() {
  renderizarRuedaMaterias(false);
  renderizarTemarioYLeccion();
  renderizarCatalogo();
  renderizarApuntesYFavoritos();
  renderizarQuiz();
  actualizarPerfil();
  actualizarNotificaciones();
}

iniciarRelojesDiscretos();
iniciarCampanitasNotificaciones();
crearDecoracionAmbiente();
actualizarTodo();
navegarSeccion('sec-inicio');