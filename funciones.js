// funciones.js — CONALEP Tijuana II (versión corregida)
// Modo oscuro sin flash, transiciones suaves, menú PTB, y enlace activo para carreras

// ─────────────────────────────────────────────────────────────
// 1. MODO OSCURO (sin flash blanco, aplicado desde <html>)
// ─────────────────────────────────────────────────────────────
const modoBtn = document.getElementById("modoBtn");

function setIcono(esDark) {
    const icono = document.querySelector(".modo-icono");
    if (icono) icono.textContent = esDark ? "☀️" : "🌙";
}

function aplicarModo(esDark) {
    if (esDark) {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
    }
    setIcono(esDark);
}

function aplicarModoGuardado() {
    const esDark = localStorage.getItem('modo') === 'dark';
    aplicarModo(esDark);
}

if (modoBtn) {
    modoBtn.addEventListener("click", () => {
        const esDark = !document.documentElement.classList.contains('dark');
        localStorage.setItem("modo", esDark ? "dark" : "light");
        aplicarModo(esDark);
    });
}

aplicarModoGuardado();

// ─────────────────────────────────────────────────────────────
// 2. MENÚ DESPLEGABLE PTB (hover + click fijo)
// ─────────────────────────────────────────────────────────────
const dropdownLi = document.querySelector('.nav-dropdown');
const trigger = document.querySelector('.nav-dropdown-trigger');

if (dropdownLi && trigger) {
    let isForced = false;

    function openMenu() {
        dropdownLi.classList.add('force-open');
        isForced = true;
    }

    function closeMenu() {
        dropdownLi.classList.remove('force-open');
        isForced = false;
    }

    function toggleMenu() {
        if (isForced) closeMenu();
        else openMenu();
    }

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    document.addEventListener('click', (e) => {
        if (isForced && !dropdownLi.contains(e.target)) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth <= 640 && isForced) closeMenu();
    });
}

// ─────────────────────────────────────────────────────────────
// 3. TRANSICIONES SUAVES + PRECARGA (sin flash)
// ─────────────────────────────────────────────────────────────
const transitionOverlay = document.getElementById('page-transition');

if (transitionOverlay) {
    const preloadLinks = new Set();
    function preloadPage(href) {
        if (preloadLinks.has(href)) return;
        preloadLinks.add(href);
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = href;
        document.head.appendChild(link);
    }

    document.querySelectorAll('a').forEach(enlace => {
        const href = enlace.getAttribute('href');
        if (!href) return;
        if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
        if (href === '#' || href === '') return;

        enlace.addEventListener('mouseenter', () => preloadPage(href));
        enlace.addEventListener('touchstart', () => preloadPage(href));

        enlace.addEventListener('click', (e) => {
            e.preventDefault();
            transitionOverlay.style.opacity = '1';
            setTimeout(() => {
                window.location.href = href;
            }, 150);
        });
    });
}

window.addEventListener('pageshow', () => {
    if (transitionOverlay) {
        setTimeout(() => { transitionOverlay.style.opacity = '0'; }, 50);
    }
});
window.addEventListener('load', () => {
    if (transitionOverlay) {
        setTimeout(() => { transitionOverlay.style.opacity = '0'; }, 50);
    }
});

// ─────────────────────────────────────────────────────────────
// 4. MARCAR ENLACE ACTIVO EN EL MENÚ (CORREGIDO)
// ─────────────────────────────────────────────────────────────
function marcarActivo() {
    // Obtener el nombre del archivo actual (ej: "informatica.html")
    let pagina = window.location.pathname.split("/").pop();
    if (!pagina || pagina === "") pagina = "index.html";

    // Lista de páginas de carrera (asegúrate de que coincidan exactamente)
    const paginasCarrera = [
        "administracion.html",
        "alimentos.html",
        "conservacion.html",
        "informatica.html"
    ];

    // Limpiar todas las clases activo de los elementos del menú
    const allMenuItems = document.querySelectorAll(".nav > li > a, .nav-link-ptb");
    allMenuItems.forEach(item => {
        if (item.classList) item.classList.remove("activo");
    });

    // Determinar qué elemento debe marcarse
    if (paginasCarrera.includes(pagina)) {
        // Estamos en una página de carrera -> marcar PTB
        const ptbElement = document.querySelector(".nav-link-ptb");
        if (ptbElement) {
            ptbElement.classList.add("activo");
        }
    } else {
        // Página normal: marcar el enlace correspondiente
        const enlaceNormal = document.querySelector(`.nav > li > a[href="${pagina}"]`);
        if (enlaceNormal) {
            enlaceNormal.classList.add("activo");
        } else {
            // Si no se encuentra, intentar con el href relativo (sin ./)
            const enlaceAlternativo = document.querySelector(`.nav > li > a[href="./${pagina}"]`);
            if (enlaceAlternativo) enlaceAlternativo.classList.add("activo");
        }
    }
}

// Ejecutar al cargar la página y también después de un pequeño retraso 
// para asegurar que el DOM esté completamente listo
marcarActivo();
document.addEventListener("DOMContentLoaded", marcarActivo);
window.addEventListener("load", marcarActivo);