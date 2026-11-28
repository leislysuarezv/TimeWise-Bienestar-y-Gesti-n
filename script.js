// --- FUNCIONES GLOBALES: MENÚ MÓVIL, SUBMENÚ Y TRADUCCIÓN ---

function esVistaMovil() {
    return window.innerWidth <= 900;
}

function cerrarSubmenuModulos() {
    document.querySelectorAll('.menu-desplegable .contenido-desplegable').forEach((sub) => {
        sub.classList.remove('abierto-movil');
        if (esVistaMovil()) {
            sub.style.display = 'none';
        } else {
            sub.style.display = '';
        }
    });
    document.querySelectorAll('.menu-desplegable .enlace-desplegable').forEach((btn) => {
        btn.setAttribute('aria-expanded', 'false');
    });
}

function cerrarMenuMovil() {
    const menu = document.getElementById('menu-navegacion');
    if (!menu) return;
    menu.classList.remove('activo');
    cerrarSubmenuModulos();
    if (esVistaMovil()) {
        menu.style.display = 'none';
    } else {
        menu.style.display = 'flex';
    }
}

function alternarMenuMovil() {
    const menu = document.getElementById('menu-navegacion');
    if (!menu) return;

    if (!esVistaMovil()) {
        menu.style.display = 'flex';
        menu.classList.remove('activo');
        return;
    }

    const estaAbierto = menu.classList.contains('activo');
    if (estaAbierto) {
        menu.classList.remove('activo');
        menu.style.display = 'none';
        cerrarSubmenuModulos();
    } else {
        menu.classList.add('activo');
        menu.style.display = 'flex';
    }
}

function sincronizarMenuSegunPantalla() {
    const menu = document.getElementById('menu-navegacion');
    const btnHamb = document.querySelector('.btn-hamburguesa');
    if (!menu) return;

    if (!esVistaMovil()) {
        menu.style.display = 'flex';
        menu.classList.remove('activo');
        if (btnHamb) btnHamb.style.display = 'none';
        document.querySelectorAll('.menu-desplegable .contenido-desplegable').forEach((sub) => {
            sub.style.display = '';
            sub.classList.remove('abierto-movil');
        });
    } else {
        if (btnHamb) btnHamb.style.display = 'inline-flex';
        if (!menu.classList.contains('activo')) {
            menu.style.display = 'none';
        }
        document.querySelectorAll('.menu-desplegable .contenido-desplegable').forEach((sub) => {
            if (!sub.classList.contains('abierto-movil')) {
                sub.style.display = 'none';
            }
        });
    }
}

function obtenerIdiomaActual() {
    return localStorage.getItem('idiomaTimeWise') || localStorage.getItem('timeWise_idioma') || document.documentElement.lang || 'es';
}

function traducirElementosData(idioma) {
    const lang = idioma === 'en' ? 'en' : 'es';
    localStorage.setItem('idiomaTimeWise', lang);
    localStorage.setItem('timeWise_idioma', lang);
    document.documentElement.lang = lang;

    const elementos = document.querySelectorAll('[data-es][data-en]');
    elementos.forEach((el) => {
        const texto = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-es');
        if (texto === null) return;
        if (el.children.length === 0 || el.classList.contains('badge-bienestar')) {
            el.textContent = texto;
        } else {
            el.innerHTML = texto;
        }
    });

    const opcionesSelect = document.querySelectorAll('select option[data-es-text][data-en-text]');
    opcionesSelect.forEach((opt) => {
        const numero = opt.value;
        const textoUnidad = lang === 'en' ? opt.getAttribute('data-en-text') : opt.getAttribute('data-es-text');
        opt.textContent = `${numero} ${textoUnidad}`;
    });

    const inputs = document.querySelectorAll('[data-es-placeholder][data-en-placeholder]');
    inputs.forEach((input) => {
        input.placeholder = lang === 'en' ? input.getAttribute('data-en-placeholder') : input.getAttribute('data-es-placeholder');
    });

    const elementosAria = document.querySelectorAll('[data-es-aria][data-en-aria]');
    elementosAria.forEach((el) => {
        el.setAttribute('aria-label', lang === 'en' ? el.getAttribute('data-en-aria') : el.getAttribute('data-es-aria'));
    });
}

function actualizarEtiquetasAccesibilidad(langForzado) {
    const lang = (langForzado || obtenerIdiomaActual()) === 'en' ? 'en' : 'es';
    const btnAbrir = document.getElementById('btn-flotante-accesibilidad');
    const tituloPanel = document.getElementById('titulo-panel-accesibilidad');
    const btnTexto = document.getElementById('btn-tamano-texto');
    const btnLuz = document.getElementById('btn-luz-suave');
    const btnContraste = document.getElementById('btn-alto-contraste');

    if (btnAbrir) {
        btnAbrir.textContent = lang === 'en' ? '♿ Accessibility' : '♿ Accesibilidad';
        btnAbrir.setAttribute('aria-label', lang === 'en' ? 'Open accessibility options' : 'Abrir opciones de accesibilidad');
    }
    if (tituloPanel) {
        tituloPanel.textContent = lang === 'en' ? 'Accessibility options' : 'Opciones de accesibilidad';
    }
    if (btnTexto) {
        btnTexto.textContent = lang === 'en' ? 'Low vision (Text +)' : 'Baja visión (Texto +)';
        btnTexto.setAttribute('aria-label', lang === 'en' ? 'Low vision: increase text size' : 'Baja visión: aumentar tamaño de texto');
    }
    if (btnLuz) {
        btnLuz.textContent = lang === 'en' ? 'Soft light (Low glare)' : 'Luz suave (Poca luz)';
        btnLuz.setAttribute('aria-label', lang === 'en' ? 'Low light tolerance: soft warm mode' : 'Poca tolerancia a la luz: modo suave');
    }
    if (btnContraste) {
        btnContraste.textContent = lang === 'en' ? 'Colorblind (Contrast)' : 'Daltonismo (Contraste)';
        btnContraste.setAttribute('aria-label', lang === 'en' ? 'Colorblind and contrast: strong borders and markers' : 'Daltonismo y contraste: bordes y marcas claras');
    }
}

function cambiarIdioma(idioma) {
    const lang = idioma === 'en' ? 'en' : 'es';
    traducirElementosData(lang);
    actualizarEtiquetasAccesibilidad(lang);
    if (typeof actualizarBarraProgreso === 'function') {
        actualizarBarraProgreso();
    }
    if (typeof actualizarContadorRutina === 'function') {
        actualizarContadorRutina();
    }
}

function cambiarIdiomaPersonalizado(idioma) {
    cambiarIdioma(idioma);
}

window.addEventListener('DOMContentLoaded', () => {
    cambiarIdioma(obtenerIdiomaActual());
    sincronizarMenuSegunPantalla();
});


// --- INTERACTIVIDAD ESPECÍFICA DEL MÓDULO 1 ---

function desplegarDetalle(id) {
    const elemento = document.getElementById(id);
    if (!elemento) return;
    if (elemento.style.display === 'none' || elemento.style.display === '') {
        elemento.style.display = 'block';
    } else {
        elemento.style.display = 'none';
    }
}

function calcularBloques() {
    const selectHoras = document.getElementById('select-horas');
    const contenedor = document.getElementById('resultado-calculadora');
    if (!selectHoras || !contenedor) return;

    const horas = selectHoras.value;
    contenedor.style.display = 'block';
    const idiomaActual = obtenerIdiomaActual();

    if (horas === '2') {
        contenedor.innerHTML = idiomaActual === 'en'
            ? `<strong style="color: #2f855a;">Recommended distribution for 2 hours:</strong><br>` +
              `• <strong>1 hour and 30 minutes:</strong> Deep focus block (Main subject or demanding reading).<br>` +
              `• <strong>30 minutes:</strong> General review and organization for the next day.`
            : `<strong style="color: #2f855a;">Distribución recomendada para 2 horas:</strong><br>` +
              `• <strong>1 hora y 30 minutos:</strong> Bloque de enfoque profundo (Asignatura principal o lectura exigente).<br>` +
              `• <strong>30 minutos:</strong> Repaso general y organización para el día siguiente.`;
    } else if (horas === '4') {
        contenedor.innerHTML = idiomaActual === 'en'
            ? `<strong style="color: #2f855a;">Recommended distribution for 4 hours:</strong><br>` +
              `• <strong>Block 1 (1.5h):</strong> High mental demand task (leveraging your energy peaks).<br>` +
              `• <strong>Active Break (15 min):</strong> Brief disconnection and hydration.<br>` +
              `• <strong>Block 2 (1.5h):</strong> Second subject, practical work, or research.<br>` +
              `• <strong>Block 3 (45 min):</strong> Supplementary readings and pending tasks review.`
            : `<strong style="color: #2f855a;">Distribución recomendada para 4 horas:</strong><br>` +
              `• <strong>Bloque 1 (1.5h):</strong> Tarea de mayor exigencia mental (aprovechando tus picos de energía).<br>` +
              `• <strong>Pausa Activa (15 min):</strong> Desconexión breve e hidratación.<br>` +
              `• <strong>Bloque 2 (1.5h):</strong> Segunda materia, trabajos prácticos o investigación.<br>` +
              `• <strong>Bloque 3 (45 min):</strong> Lecturas complementarias y revisión de pendientes.`;
    } else {
        contenedor.innerHTML = idiomaActual === 'en'
            ? `<strong style="color: #2f855a;">Recommended distribution for 6 hours:</strong><br>` +
              `• <strong>Morning/Main Block (3h):</strong> Divided into two focus sessions with complex tasks.<br>` +
              `• <strong>Lunch/Rest Break (1h):</strong> Mandatory mental recovery.<br>` +
              `• <strong>Afternoon/Secondary Block (2h):</strong> Collaborative work, reviews, and next day planning.`
            : `<strong style="color: #2f855a;">Distribución recomendada para 6 horas:</strong><br>` +
              `• <strong>Mañana/Bloque Principal (3h):</strong> Dividido en dos sesiones de enfoque con tareas complejas.<br>` +
              `• <strong>Pausa de Almuerzo/Descanso (1h):</strong> Recuperación mental obligatoria.<br>` +
              `• <strong>Tarde/Bloque Secundario (2h):</strong> Trabajos colaborativos, repasos y planificación del día siguiente.`;
    }
}


// --- LÓGICA DE PROGRESO Y GAMIFICACIÓN ---

function registrarModuloVisto(numeroModulo) {
    const modulosVistos = JSON.parse(localStorage.getItem('timeWise_modulos')) || [];
    if (!modulosVistos.includes(numeroModulo)) {
        modulosVistos.push(numeroModulo);
        localStorage.setItem('timeWise_modulos', JSON.stringify(modulosVistos));
    }
}

function actualizarBarraProgreso() {
    const barraFill = document.getElementById('progress-bar-fill');
    const textoProgreso = document.getElementById('progress-text');
    const mensajeFelicitaciones = document.getElementById('mensaje-felicitaciones');

    if (!barraFill || !textoProgreso) return;

    const modulosVistos = JSON.parse(localStorage.getItem('timeWise_modulos')) || [];
    const totalModulos = 5;
    let completados = modulosVistos.length;
    if (completados > totalModulos) completados = totalModulos;

    const porcentaje = Math.round((completados / totalModulos) * 100);
    barraFill.style.width = porcentaje + '%';

    const idioma = obtenerIdiomaActual();

    if (idioma === 'en') {
        textoProgreso.innerText = `Completed modules: ${completados} of ${totalModulos} (${porcentaje}%)`;
        if (completados === totalModulos && mensajeFelicitaciones) {
            mensajeFelicitaciones.innerText = '🎉 Congratulations! You have completed all modules and achieved full time management balance!';
            mensajeFelicitaciones.style.display = 'block';
        }
    } else {
        textoProgreso.innerText = `Módulos completados: ${completados} de ${totalModulos} (${porcentaje}%)`;
        if (completados === totalModulos && mensajeFelicitaciones) {
            mensajeFelicitaciones.innerText = '🎉 ¡Felicitaciones! Has completado todos los módulos y alcanzado el balance total en tu gestión del tiempo.';
            mensajeFelicitaciones.style.display = 'block';
        }
    }

    const badges = document.querySelectorAll('.badges-wrapper span');
    if (badges.length >= 3) {
        if (completados >= 1) activarBadge(badges[0]);
        if (completados >= 3) activarBadge(badges[1]);
        if (completados >= 5) activarBadge(badges[2]);
    }
}

function activarBadge(elemento) {
    if (elemento) {
        elemento.style.background = '#ecc94b';
        elemento.style.color = '#744210';
    }
}

function reiniciarProgreso() {
    localStorage.removeItem('timeWise_modulos');
    location.reload();
}


// --- ACCESIBILIDAD FLOTANTE, BARRA FIJA Y NAVEGACIÓN MÓVIL ---

(function habilitarAccesibilidadTimeWise() {
    let observadorHeader = null;

    function ajustarEspacioEncabezadoFijo() {
        const header = document.querySelector('header.encabezado, .encabezado');
        if (!header) return;
        const altoHeader = header.getBoundingClientRect().height;
        if (altoHeader > 0) {
            document.body.style.paddingTop = Math.ceil(altoHeader) + 'px';
        }
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('button, a');
        if (!btn) return;
        const onclickAttr = (btn.getAttribute('onclick') || '').toLowerCase();
        const textoBtn = (btn.textContent || '').trim().toUpperCase();

        if (onclickAttr.includes("'en'") || onclickAttr.includes('"en"') || textoBtn === 'EN') {
            setTimeout(() => cambiarIdioma('en'), 0);
        } else if (onclickAttr.includes("'es'") || onclickAttr.includes('"es"') || textoBtn === 'ES') {
            setTimeout(() => cambiarIdioma('es'), 0);
        }
    }, true);

    const estiloAccesible = document.createElement('style');
    estiloAccesible.textContent = `
        header.encabezado,
        .encabezado {
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            max-width: 100vw !important;
            z-index: 1000 !important;
            background-color: #ffffff !important;
            box-sizing: border-box !important;
            box-shadow: 0 6px 20px -14px rgba(29, 29, 31, 0.28) !important;
        }

        .widget-accesibilidad-flotante {
            position: fixed !important;
            right: 18px !important;
            bottom: 18px !important;
            z-index: 2000 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: flex-end !important;
            gap: 10px !important;
        }

        .btn-flotante-accesibilidad {
            background: #1f6f54 !important;
            color: #ffffff !important;
            border: 2px solid #144d39 !important;
            padding: 10px 16px !important;
            border-radius: 980px !important;
            font-size: 13px !important;
            font-weight: 700 !important;
            cursor: pointer !important;
            box-shadow: 0 10px 24px -8px rgba(29, 29, 31, 0.35) !important;
            display: inline-flex !important;
            align-items: center !important;
            gap: 6px !important;
            white-space: nowrap !important;
        }

        .panel-accesibilidad-flotante {
            display: none;
            flex-direction: column;
            gap: 8px;
            background: #ffffff !important;
            color: #1d1d1f !important;
            border: 1px solid #d8e4dd !important;
            border-radius: 18px !important;
            padding: 14px !important;
            min-width: 225px !important;
            box-shadow: 0 14px 32px -12px rgba(29, 29, 31, 0.28) !important;
        }

        .panel-accesibilidad-flotante.abierto {
            display: flex !important;
        }

        .titulo-panel-accesibilidad {
            font-size: 12px !important;
            font-weight: 700 !important;
            color: #4a5568 !important;
            margin: 0 0 2px 0 !important;
        }

        .btn-opcion-accesible {
            background: #f5f5f7 !important;
            color: #1d1d1f !important;
            border: 1.5px solid #cbd5e0 !important;
            padding: 9px 12px !important;
            border-radius: 980px !important;
            font-size: 12px !important;
            font-weight: 700 !important;
            cursor: pointer !important;
            text-align: left !important;
            white-space: nowrap !important;
        }

        .btn-opcion-accesible[aria-pressed="true"] {
            background: #1f6f54 !important;
            color: #ffffff !important;
            border-color: #144d39 !important;
        }

        /* Baja visión */
        body.lectura-ampliada {
            zoom: 1.18;
            letter-spacing: 0.012em;
        }

        /* Poca tolerancia a la luz */
        body.luz-suave {
            background-color: #f4efe6 !important;
            color: #2b2926 !important;
        }
        body.luz-suave header.encabezado,
        body.luz-suave .encabezado,
        body.luz-suave .panel-accesibilidad-flotante {
            background-color: #ebe4d8 !important;
            color: #2b2926 !important;
        }
        body.luz-suave main,
        body.luz-suave section,
        body.luz-suave article,
        body.luz-suave aside,
        body.luz-suave .ficha-interactiva,
        body.luz-suave .ficha-credito,
        body.luz-suave .tarjeta-pregunta,
        body.luz-suave .bloque-referencias,
        body.luz-suave .nota-inclusion,
        body.luz-suave .panel-temporizador,
        body.luz-suave .resultado-reto,
        body.luz-suave .resultado-quiz,
        body.luz-suave .marco-tabla,
        body.luz-suave .tabla-rutina {
            background-color: #f9f5ee !important;
            color: #2b2926 !important;
            filter: brightness(0.95);
        }

        /* Daltonismo y alto contraste */
        body.alto-contraste {
            background-color: #ffffff !important;
            color: #000000 !important;
        }
        body.alto-contraste p,
        body.alto-contraste li,
        body.alto-contraste span,
        body.alto-contraste label,
        body.alto-contraste td,
        body.alto-contraste th {
            color: #000000 !important;
        }
        body.alto-contraste a {
            text-decoration: underline !important;
            font-weight: 700 !important;
        }
        body.alto-contraste button,
        body.alto-contraste .enlace-pildora,
        body.alto-contraste .ficha-interactiva,
        body.alto-contraste .ficha-credito,
        body.alto-contraste .tarjeta-pregunta {
            border: 2px solid #111111 !important;
        }
        body.alto-contraste .activa::before,
        body.alto-contraste .listo::before,
        body.alto-contraste .btn-hecho-fila.activa::before {
            content: "✓ ";
            font-weight: 900;
        }

        @media (max-width: 900px) {
            .widget-accesibilidad-flotante {
                right: 12px !important;
                bottom: 12px !important;
            }
            .btn-flotante-accesibilidad {
                padding: 9px 14px !important;
                font-size: 12px !important;
            }
            body.lectura-ampliada {
                zoom: 1.08;
            }
        }

        @supports not (zoom: 1.18) {
            body.lectura-ampliada main,
            body.lectura-ampliada main p,
            body.lectura-ampliada main li,
            body.lectura-ampliada main label,
            body.lectura-ampliada main a,
            body.lectura-ampliada main button,
            body.lectura-ampliada main span,
            body.lectura-ampliada main div,
            body.lectura-ampliada main h1,
            body.lectura-ampliada main h2,
            body.lectura-ampliada main h3,
            body.lectura-ampliada main h4 {
                font-size: 1.15em !important;
                line-height: 1.6 !important;
            }
        }

        a:focus-visible,
        button:focus-visible,
        input:focus-visible,
        select:focus-visible,
        [tabindex]:focus-visible {
            outline: 3px solid #1f6f54;
            outline-offset: 2px;
        }

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
        }
    `;
    document.head.appendChild(estiloAccesible);

    function alternarClaseAccesibilidad(claseCss, claveStorage, idBoton) {
        const activo = document.body.classList.toggle(claseCss);
        localStorage.setItem(claveStorage, activo ? '1' : '0');
        const btn = document.getElementById(idBoton);
        if (btn) btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
        requestAnimationFrame(ajustarEspacioEncabezadoFijo);
    }

    window.alternarTamanoTexto = function () {
        alternarClaseAccesibilidad('lectura-ampliada', 'lecturaAmpliadaTimeWise', 'btn-tamano-texto');
    };

    window.alternarLuzSuave = function () {
        if (!document.body.classList.contains('luz-suave')) {
            document.body.classList.remove('alto-contraste');
            localStorage.setItem('altoContrasteTimeWise', '0');
            const btnC = document.getElementById('btn-alto-contraste');
            if (btnC) btnC.setAttribute('aria-pressed', 'false');
        }
        alternarClaseAccesibilidad('luz-suave', 'luzSuaveTimeWise', 'btn-luz-suave');
    };

    window.alternarAltoContraste = function () {
        if (!document.body.classList.contains('alto-contraste')) {
            document.body.classList.remove('luz-suave');
            localStorage.setItem('luzSuaveTimeWise', '0');
            const btnL = document.getElementById('btn-luz-suave');
            if (btnL) btnL.setAttribute('aria-pressed', 'false');
        }
        alternarClaseAccesibilidad('alto-contraste', 'altoContrasteTimeWise', 'btn-alto-contraste');
    };

    function montarWidgetAccesibilidad() {
        if (localStorage.getItem('lecturaAmpliadaTimeWise') === '1') {
            document.body.classList.add('lectura-ampliada');
        }
        if (localStorage.getItem('luzSuaveTimeWise') === '1') {
            document.body.classList.add('luz-suave');
        }
        if (localStorage.getItem('altoContrasteTimeWise') === '1') {
            document.body.classList.add('alto-contraste');
        }

        if (!document.getElementById('widget-accesibilidad-timewise')) {
            const widget = document.createElement('div');
            widget.id = 'widget-accesibilidad-timewise';
            widget.className = 'widget-accesibilidad-flotante';

            const panel = document.createElement('div');
            panel.id = 'panel-accesibilidad-flotante';
            panel.className = 'panel-accesibilidad-flotante';
            panel.setAttribute('role', 'region');

            const titulo = document.createElement('p');
            titulo.id = 'titulo-panel-accesibilidad';
            titulo.className = 'titulo-panel-accesibilidad';

            const btnT = document.createElement('button');
            btnT.type = 'button';
            btnT.id = 'btn-tamano-texto';
            btnT.className = 'btn-opcion-accesible';
            btnT.setAttribute('aria-pressed', document.body.classList.contains('lectura-ampliada') ? 'true' : 'false');
            btnT.addEventListener('click', window.alternarTamanoTexto);

            const btnL = document.createElement('button');
            btnL.type = 'button';
            btnL.id = 'btn-luz-suave';
            btnL.className = 'btn-opcion-accesible';
            btnL.setAttribute('aria-pressed', document.body.classList.contains('luz-suave') ? 'true' : 'false');
            btnL.addEventListener('click', window.alternarLuzSuave);

            const btnC = document.createElement('button');
            btnC.type = 'button';
            btnC.id = 'btn-alto-contraste';
            btnC.className = 'btn-opcion-accesible';
            btnC.setAttribute('aria-pressed', document.body.classList.contains('alto-contraste') ? 'true' : 'false');
            btnC.addEventListener('click', window.alternarAltoContraste);

            panel.appendChild(titulo);
            panel.appendChild(btnT);
            panel.appendChild(btnL);
            panel.appendChild(btnC);

            const btnAbrir = document.createElement('button');
            btnAbrir.type = 'button';
            btnAbrir.id = 'btn-flotante-accesibilidad';
            btnAbrir.className = 'btn-flotante-accesibilidad';
            btnAbrir.setAttribute('aria-expanded', 'false');
            btnAbrir.setAttribute('aria-controls', 'panel-accesibilidad-flotante');
            btnAbrir.addEventListener('click', (e) => {
                e.stopPropagation();
                const abierto = panel.classList.toggle('abierto');
                btnAbrir.setAttribute('aria-expanded', abierto ? 'true' : 'false');
                actualizarEtiquetasAccesibilidad();
            });

            document.addEventListener('click', (e) => {
                if (!widget.contains(e.target) && panel.classList.contains('abierto')) {
                    panel.classList.remove('abierto');
                    btnAbrir.setAttribute('aria-expanded', 'false');
                }
            });

            widget.appendChild(panel);
            widget.appendChild(btnAbrir);
            document.body.appendChild(widget);
        }

        actualizarEtiquetasAccesibilidad();
    }

    function inicializarEventosMenuYAccesibilidad() {
        if (esVistaMovil()) {
            cerrarMenuMovil();
        } else {
            sincronizarMenuSegunPantalla();
        }

        document.querySelectorAll('.menu-desplegable').forEach((grupo) => {
            const disparador = grupo.querySelector('.enlace-desplegable');
            const subMenu = grupo.querySelector('.contenido-desplegable');
            if (!disparador || !subMenu || disparador.dataset.movilListo === '1') return;
            disparador.dataset.movilListo = '1';

            if (!disparador.hasAttribute('tabindex')) disparador.setAttribute('tabindex', '0');
            if (!disparador.hasAttribute('role')) disparador.setAttribute('role', 'button');
            if (!disparador.hasAttribute('aria-expanded')) disparador.setAttribute('aria-expanded', 'false');

            disparador.addEventListener('click', (e) => {
                if (!esVistaMovil()) return;
                e.preventDefault();
                e.stopPropagation();
                const estaAbierto = subMenu.classList.contains('abierto-movil');
                cerrarSubmenuModulos();
                if (!estaAbierto) {
                    subMenu.classList.add('abierto-movil');
                    subMenu.style.display = 'flex';
                    subMenu.style.flexDirection = 'column';
                    disparador.setAttribute('aria-expanded', 'true');
                }
            });

            disparador.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (esVistaMovil()) {
                        disparador.click();
                    } else {
                        const expandido = disparador.getAttribute('aria-expanded') === 'true';
                        disparador.setAttribute('aria-expanded', (!expandido).toString());
                    }
                }
            });
        });

        document.querySelectorAll('#menu-navegacion a').forEach((enlace) => {
            if (enlace.dataset.cierreListo === '1') return;
            enlace.dataset.cierreListo = '1';
            enlace.addEventListener('click', () => {
                if (esVistaMovil()) {
                    cerrarMenuMovil();
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        montarWidgetAccesibilidad();
        inicializarEventosMenuYAccesibilidad();
        cambiarIdioma(obtenerIdiomaActual());
        sincronizarMenuSegunPantalla();
        ajustarEspacioEncabezadoFijo();
    });

    window.addEventListener('pageshow', () => {
        montarWidgetAccesibilidad();
        inicializarEventosMenuYAccesibilidad();
        cambiarIdioma(obtenerIdiomaActual());
        sincronizarMenuSegunPantalla();
        ajustarEspacioEncabezadoFijo();
    });

    document.addEventListener('click', (e) => {
        if (!esVistaMovil()) return;
        const menu = document.getElementById('menu-navegacion');
        const btnHamb = document.querySelector('.btn-hamburguesa');
        if (!menu || !menu.classList.contains('activo')) return;

        const tocoMenu = menu.contains(e.target);
        const tocoBoton = btnHamb && btnHamb.contains(e.target);
        if (!tocoMenu && !tocoBoton) {
            cerrarMenuMovil();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (esVistaMovil()) {
                cerrarMenuMovil();
            }
            const panel = document.getElementById('panel-accesibilidad-flotante');
            const btnAbrir = document.getElementById('btn-flotante-accesibilidad');
            if (panel && panel.classList.contains('abierto')) {
                panel.classList.remove('abierto');
                if (btnAbrir) btnAbrir.setAttribute('aria-expanded', 'false');
            }
        }
    });

    const header = document.querySelector('header.encabezado, .encabezado');
    if (header && typeof ResizeObserver !== 'undefined') {
        observadorHeader = new ResizeObserver(() => ajustarEspacioEncabezadoFijo());
        observadorHeader.observe(header);
    }

    window.addEventListener('resize', () => {
        sincronizarMenuSegunPantalla();
        ajustarEspacioEncabezadoFijo();
    });

    window.addEventListener('load', () => {
        cambiarIdioma(obtenerIdiomaActual());
        ajustarEspacioEncabezadoFijo();
    });
})();
