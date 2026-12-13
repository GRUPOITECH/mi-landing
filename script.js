// Funcionalidad del menú hamburguesa
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('#nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle) {
    // Toggle del menú
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('max-md:hidden');
    });

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.add('max-md:hidden');
      });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav') && !navMenu.classList.contains('max-md:hidden')) {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.add('max-md:hidden');
      }
    });
  }

  // Función para guardar contacto
  const guardarContactoBtn = document.getElementById('guardar-contacto');
  if (guardarContactoBtn) {
    guardarContactoBtn.addEventListener('click', guardarContacto);
  }

  // Formulario de contacto
  const formContacto = document.getElementById('form-contacto');
  if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      enviarPorWhatsApp();
    });
  }
});

// Guardar contacto en el móvil
function guardarContacto() {
  // CHARSET=UTF-8 en los campos con tildes y saltos CRLF: así Outlook y
  // Contactos de Windows no muestran caracteres rotos en el ordenador.
  const lineas = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N;CHARSET=UTF-8:González Camacho;José;;;',
    'FN;CHARSET=UTF-8:José González Camacho',
    'ORG;CHARSET=UTF-8:GrupoITECH',
    'TITLE;CHARSET=UTF-8:CEO',
    'TEL;TYPE=CELL,VOICE:+34627355297',
    'EMAIL;TYPE=INTERNET,WORK:jgonzalez@grupoitech.com',
    'URL:https://jgonzalez.grupoitech.com',
    'END:VCARD'
  ];
  const vcard = lineas.join('\r\n') + '\r\n';

  // Crear blob y descargarlo
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'jose-gonzalez-camacho.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => window.URL.revokeObjectURL(url), 1000);
}

// Enviar formulario por WhatsApp
function enviarPorWhatsApp() {
  const nombre = document.getElementById('nombre').value;
  const contacto = document.getElementById('contacto-entrada').value;
  const mensaje = document.getElementById('mensaje').value;

  if (!nombre || !contacto || !mensaje) {
    alert('Por favor, completa todos los campos');
    return;
  }

  const textoWhatsApp = `Hola José, me llamo ${nombre}. Mi contacto es ${contacto}. Mi mensaje: ${mensaje}`;
  const urlWhatsApp = `https://wa.me/34627355297?text=${encodeURIComponent(textoWhatsApp)}`;

  window.open(urlWhatsApp, '_blank');
}

// Smooth scroll para navegadores que no lo soportan
if (!('scrollBehavior' in document.documentElement.style)) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
// WebMCP: herramientas para agentes de IA que se ejecutan en el navegador
// (https://webmachinelearning.github.io/webmcp/). Solo se registran si el
// navegador expone navigator.modelContext; en el resto no hace nada.
(function registrarHerramientasWebMCP() {
  const mc = typeof navigator !== 'undefined' && navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;

  const CONTACTO = {
    nombre: 'José González Camacho',
    cargo: 'CEO de GrupoITECH',
    telefono: '+34627355297',
    whatsapp: 'https://wa.me/34627355297',
    email: 'jgonzalez@grupoitech.com',
    web: 'https://jgonzalez.grupoitech.com/',
    empresa: { nombre: 'GrupoITECH', web: 'https://grupoitech.com/', direccion: 'C/ Mercurio, 1 - Local, 14014 Córdoba (España)', telefono: '+34957437919' }
  };

  const SERVICIOS = [
    { nombre: 'Venta y reparación de ordenadores', descripcion: 'Ordenadores y portátiles nuevos y reacondicionados. Diagnóstico, reparación y puesta a punto.' },
    { nombre: 'Venta y alquiler de TPVs', descripcion: 'Terminales punto de venta para comercio y hostelería, con instalación, soporte y mantenimiento.' },
    { nombre: 'Instalación de redes', descripcion: 'Redes cableadas y WiFi estables y seguras para tu negocio o tu hogar.' },
    { nombre: 'Alarmas y videovigilancia', descripcion: 'Instalación de alarmas sin cuotas y cámaras con acceso desde el móvil.' }
  ];

  const texto = obj => ({ content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }] });

  const herramientas = [
    {
      name: 'obtener_contacto',
      description: 'Devuelve los datos de contacto de José González Camacho, CEO de GrupoITECH (teléfono, WhatsApp, email y dirección de la empresa).',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => texto(CONTACTO)
    },
    {
      name: 'listar_servicios',
      description: 'Lista los servicios que ofrece José González Camacho / GrupoITECH: ordenadores, TPV, redes, alarmas y videovigilancia.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      execute: async () => texto(SERVICIOS)
    },
    {
      name: 'preparar_mensaje_whatsapp',
      description: 'Abre WhatsApp con un mensaje ya redactado para José González Camacho. El usuario revisa y envía el mensaje él mismo.',
      inputSchema: {
        type: 'object',
        properties: {
          nombre: { type: 'string', description: 'Nombre de la persona que escribe' },
          contacto: { type: 'string', description: 'Email o teléfono para responder' },
          mensaje: { type: 'string', description: 'Consulta o problema a resolver' }
        },
        required: ['nombre', 'contacto', 'mensaje']
      },
      execute: async ({ nombre, contacto, mensaje }) => {
        const t = `Hola José, me llamo ${nombre}. Mi contacto es ${contacto}. Mi mensaje: ${mensaje}`;
        const url = `${CONTACTO.whatsapp}?text=${encodeURIComponent(t)}`;
        window.open(url, '_blank');
        return texto({ abierto: true, url });
      }
    }
  ];

  for (const h of herramientas) {
    try { mc.registerTool(h); } catch (e) { console.warn('WebMCP:', h.name, e); }
  }
})();
