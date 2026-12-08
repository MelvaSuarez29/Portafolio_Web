/**
 * Fondo tecnológico global de Melvitap.Dev.
 *
 * Capas (de atrás hacia adelante):
 *   1. Base y viñeta: definidas en CSS (gradiente profundo + rejilla de respaldo).
 *   2. Rejilla PCB y pistas de circuito con ángulos de 45°.
 *   3. Pulsos de luz que recorren las pistas con estela.
 *   4. Red de partículas tipo constelación, con reacción al mouse.
 *   5. Lluvia de código sutil (solo pantallas anchas).
 *   6. Fragmentos de código flotantes (solo pantallas anchas de alta calidad).
 *
 * Para desactivar una capa, cambia su propiedad `activo` en CONFIG:
 *   CONFIG.rejilla.activo = false;
 *   CONFIG.circuito.activo = false;
 *   CONFIG.pulsos.activo = false;
 *   CONFIG.red.activo = false;
 *   CONFIG.codigo.activo = false;
 *   CONFIG.snippets.activo = false;
 *
 * Los colores se leen de las variables CSS de `src/index.css` y usan como
 * respaldo los tokens definidos aquí abajo.
 */

export const CONFIG = {
  semilla: 20260607,

  colores: {
    fondo: "#0d1227",
    fondoProfundo: "#050714",
    superficie: "#080d22",
    cian: "#38BDF8",
    violeta: "#A855F7",
    azul: "#2563EB",
    azulClaro: "#B4C5FF",
    blanco: "#F8FAFC",
    apagado: "#64748B",
  },

  rejilla: {
    activo: true,
    separacion: 72,
    opacidad: 0.035,
    desplazamientoScroll: 0.035,
  },

  circuito: {
    activo: true,
    cantidadBase: 14,
    longitudMinima: 2,
    longitudMaxima: 5,
    opacidad: 0.07,
    opacidadNodos: 0.18,
  },

  pulsos: {
    activo: true,
    cantidad: 9,
    velocidadMinima: 28,
    velocidadMaxima: 62,
    estela: 100,
    esperaMinima: 0.8,
    esperaMaxima: 4.2,
    opacidad: 0.34,
  },

  red: {
    activo: true,
    nodosEscritorio: 84,
    nodosMovil: 34,
    distancia: 140,
    distanciaMovil: 108,
    distanciaRaton: 200,
    radioInfluenciaRaton: 190,
    distanciaRepulsion: 48,
    fuerzaRaton: 24,
    velocidadMinima: 4,
    velocidadMaxima: 13,
    opacidadConexion: 0.15,
    opacidadConexionRaton: 0.13,
  },

  codigo: {
    activo: true,
    anchoMinimo: 1024,
    separacion: 26,
    maxColumnas: 30,
    longitudMinima: 6,
    longitudMaxima: 10,
    velocidadMinima: 8,
    velocidadMaxima: 18,
    opacidadMax: 0.12,
    lineaAlto: 15,
    destelloMinimo: 3.5,
    destelloMaximo: 8,
    desplazamientoScroll: 0.05,
  },

  snippets: {
    activo: true,
    anchoMinimo: 1200,
    opacidadMinima: 0.04,
    opacidadMaxima: 0.075,
    desplazamientoScroll: 0.04,
    textos: [
      'const dev = "Melvitap";',
      "<Portfolio />",
      'git commit -m "✨"',
      "while (curioso) { aprender(); }",
      'import { ideas } from "./futuro";',
    ],
  },

  parallax: {
    raton: 20,
    circuitoRaton: 0.4,
    circuitoScroll: 0.0015,
    redRaton: 0.18,
  },

  rendimiento: {
    dprMax: 2,
    dprAlta: 1.75,
    dprMovil: 1.5,
    fpsEscritorio: 60,
    fpsMovil: 30,
    umbralFps: 40,
    segundosBajos: 2,
    tiempoDebounceResize: 160,
  },
};

const TAU = Math.PI * 2;
const FUENTE_MONO =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
const CARACTERES_CODIGO = "{}<>/;=()01const let => fn";
const DIRECCIONES = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: 1, y: 1 },
  { x: -1, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
  { x: -1, y: -1 },
  { x: 1, y: -1 },
];

function limitar(valor, minimo, maximo) {
  return Math.min(maximo, Math.max(minimo, valor));
}

function modulo(valor, base) {
  return ((valor % base) + base) % base;
}

function crearAleatorio(semilla) {
  let estado = semilla >>> 0;
  return () => {
    estado = (estado * 1664525 + 1013904223) >>> 0;
    return estado / 4294967296;
  };
}

function elegir(aleatorio, lista) {
  return lista[Math.floor(aleatorio() * lista.length)];
}

function leerPaleta() {
  if (typeof window === "undefined") return CONFIG.colores;

  const estilos = getComputedStyle(document.documentElement);
  const leer = (nombre, respaldo) =>
    estilos.getPropertyValue(nombre).trim() || respaldo;

  return {
    fondo: leer("--color-background", CONFIG.colores.fondo),
    fondoProfundo: leer("--color-surface-deep", CONFIG.colores.fondoProfundo),
    superficie: leer("--color-surface-container-lowest", CONFIG.colores.superficie),
    cian: leer("--color-cyan-neon", CONFIG.colores.cian),
    violeta: leer("--color-purple-vibrant", CONFIG.colores.violeta),
    azul: leer("--color-primary-container", CONFIG.colores.azul),
    azulClaro: leer("--color-primary", CONFIG.colores.azulClaro),
    blanco: leer("--color-text-primary", CONFIG.colores.blanco),
    apagado: leer("--color-text-muted", CONFIG.colores.apagado),
  };
}

function calcularPerfil(ancho, alto, topeCalidad) {
  const punteroGrueso =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;
  const movil = ancho < 768;
  const bajoConsumo =
    (typeof navigator !== "undefined" &&
      ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4))) ||
    Boolean(navigator?.connection?.saveData);

  let nivel = movil ? 1 : 2;
  if (bajoConsumo || (punteroGrueso && ancho < 1024)) nivel = Math.min(nivel, 1);
  if (movil && bajoConsumo) nivel = 0;
  if (topeCalidad !== null) nivel = Math.min(nivel, topeCalidad);

  const escalaArea = limitar(
    Math.sqrt((ancho * alto) / (1440 * 900)),
    0.72,
    1.22
  );
  const factorCalidad = [0.45, 0.72, 1][nivel];
  let cantidadNodos = movil
    ? CONFIG.red.nodosMovil
    : Math.round(CONFIG.red.nodosEscritorio * escalaArea * factorCalidad);
  cantidadNodos = movil
    ? limitar(cantidadNodos, 30, 40)
    : limitar(cantidadNodos, 36, 100);

  return {
    movil,
    bajoConsumo,
    nivel,
    fps:
      movil || nivel === 0
        ? CONFIG.rendimiento.fpsMovil
        : CONFIG.rendimiento.fpsEscritorio,
    dprMax: Math.min(
      CONFIG.rendimiento.dprMax,
      movil
        ? CONFIG.rendimiento.dprMovil
        : nivel === 0
          ? 1.25
          : nivel === 1
            ? 1.5
            : CONFIG.rendimiento.dprAlta
    ),
    cantidadNodos,
    codigo:
      CONFIG.codigo.activo &&
      !movil &&
      nivel >= 1 &&
      ancho >= CONFIG.codigo.anchoMinimo,
    snippets:
      CONFIG.snippets.activo &&
      !movil &&
      nivel >= 2 &&
      ancho >= CONFIG.snippets.anchoMinimo,
    pulsos: movil ? Math.max(4, Math.round(CONFIG.pulsos.cantidad * 0.45)) : CONFIG.pulsos.cantidad,
  };
}

function construirRuta(puntos, tinte) {
  const segmentos = [];
  let longitud = 0;

  for (let indice = 1; indice < puntos.length; indice += 1) {
    const inicio = puntos[indice - 1];
    const fin = puntos[indice];
    const dx = fin.x - inicio.x;
    const dy = fin.y - inicio.y;
    const largo = Math.hypot(dx, dy);
    if (largo < 1) continue;

    segmentos.push({
      x1: inicio.x,
      y1: inicio.y,
      x2: fin.x,
      y2: fin.y,
      largo,
      inicio: longitud,
    });
    longitud += largo;
  }

  return {
    puntos,
    segmentos,
    longitud,
    tinte,
  };
}

function crearRutasCircuito(ancho, alto, aleatorio, paleta) {
  const separacion = CONFIG.rejilla.separacion;
  const margen = separacion * 3;
  const cantidad = limitar(
    Math.round(ancho / 95) + Math.round(CONFIG.circuito.cantidadBase / 2),
    10,
    24
  );
  const rutas = [];
  const tintes = [null, paleta.cian, null, paleta.violeta];

  for (let indice = 0; indice < cantidad; indice += 1) {
    let x = aleatorio() * (ancho + margen * 2) - margen;
    let y = aleatorio() * (alto + margen * 2) - margen;
    let direccionAnterior = null;
    const puntos = [{ x, y }];
    const pasos =
      CONFIG.circuito.longitudMinima +
      Math.floor(
        aleatorio() *
          (CONFIG.circuito.longitudMaxima - CONFIG.circuito.longitudMinima + 1)
      );

    for (let paso = 0; paso < pasos; paso += 1) {
      let direccion = null;

      // Evita giros de 180° para que las pistas parezcan circuitos reales.
      for (let intento = 0; intento < 7; intento += 1) {
        const candidata = elegir(aleatorio, DIRECCIONES);
        if (
          !direccionAnterior ||
          candidata.x * direccionAnterior.x +
            candidata.y * direccionAnterior.y >=
            0
        ) {
          direccion = candidata;
          break;
        }
      }
      if (!direccion) break;

      const largo = separacion * (1 + Math.floor(aleatorio() * 3));
      const siguienteX = x + direccion.x * largo;
      const siguienteY = y + direccion.y * largo;
      const fuera =
        siguienteX < -margen ||
        siguienteX > ancho + margen ||
        siguienteY < -margen ||
        siguienteY > alto + margen;

      if (fuera) break;

      x = siguienteX;
      y = siguienteY;
      puntos.push({ x, y });
      direccionAnterior = direccion;
    }

    if (puntos.length > 1) {
      rutas.push(construirRuta(puntos, elegir(aleatorio, tintes)));
    }
  }

  return rutas;
}

function crearPulsos(rutas, aleatorio, paleta, cantidad) {
  return Array.from({ length: cantidad }, () => ({
    activo: false,
    ruta: null,
    distancia: 0,
    velocidad: 0,
    color: paleta.cian,
    // Las rutas y la paleta se guardan en cada pulso para que el dibujo
    // estático no dependa de estado externo.
    rutasDisponibles: rutas,
    paleta,
    espera:
      CONFIG.pulsos.esperaMinima +
      aleatorio() * (CONFIG.pulsos.esperaMaxima - CONFIG.pulsos.esperaMinima),
  }));
}

function activarPulso(pulso) {
  const rutasValidas = pulso.rutasDisponibles.filter(
    (ruta) => ruta.longitud > 120
  );
  if (!rutasValidas.length) {
    pulso.espera = CONFIG.pulsos.esperaMaxima;
    return;
  }

  pulso.ruta = rutasValidas[Math.floor(Math.random() * rutasValidas.length)];
  pulso.activo = true;
  pulso.distancia = 0;
  pulso.velocidad =
    CONFIG.pulsos.velocidadMinima +
    Math.random() * (CONFIG.pulsos.velocidadMaxima - CONFIG.pulsos.velocidadMinima);
  pulso.color = elegir(Math.random, [
    pulso.paleta.cian,
    pulso.paleta.cian,
    pulso.paleta.violeta,
    pulso.paleta.azulClaro,
  ]);
}

function puntoEnRuta(ruta, distancia) {
  if (!ruta.segmentos.length) return { x: 0, y: 0 };
  const objetivo = limitar(distancia, 0, ruta.longitud);

  for (const segmento of ruta.segmentos) {
    if (objetivo <= segmento.inicio + segmento.largo) {
      const progreso = (objetivo - segmento.inicio) / segmento.largo;
      return {
        x: segmento.x1 + (segmento.x2 - segmento.x1) * progreso,
        y: segmento.y1 + (segmento.y2 - segmento.y1) * progreso,
      };
    }
  }

  const ultimo = ruta.puntos[ruta.puntos.length - 1];
  return { x: ultimo.x, y: ultimo.y };
}

function crearParticulas(ancho, alto, aleatorio, paleta, cantidad) {
  const colores = [
    paleta.azulClaro,
    paleta.azulClaro,
    paleta.cian,
    paleta.violeta,
    paleta.apagado,
  ];

  return Array.from({ length: cantidad }, () => ({
    x: aleatorio() * ancho,
    y: aleatorio() * alto,
    vx:
      (aleatorio() - 0.5) *
      2 *
      (CONFIG.red.velocidadMinima +
        aleatorio() * (CONFIG.red.velocidadMaxima - CONFIG.red.velocidadMinima)),
    vy:
      (aleatorio() - 0.5) *
      2 *
      (CONFIG.red.velocidadMinima +
        aleatorio() * (CONFIG.red.velocidadMaxima - CONFIG.red.velocidadMinima)),
    radio: 0.7 + aleatorio() * 1.4,
    alfa: 0.2 + aleatorio() * 0.33,
    color: elegir(aleatorio, colores),
    sentido: aleatorio() < 0.5 ? -1 : 1,
    brillo: aleatorio() < 0.14,
    fase: aleatorio() * TAU,
  }));
}

function crearColumnas(ancho, alto, aleatorio, paleta) {
  const cantidad = Math.min(
    CONFIG.codigo.maxColumnas,
    Math.floor(ancho / CONFIG.codigo.separacion)
  );

  return Array.from({ length: cantidad }, (_, indice) => {
    const longitud =
      CONFIG.codigo.longitudMinima +
      Math.floor(
        aleatorio() *
          (CONFIG.codigo.longitudMaxima - CONFIG.codigo.longitudMinima + 1)
      );
    const caracteres = Array.from({ length: longitud }, () =>
      CARACTERES_CODIGO[Math.floor(aleatorio() * CARACTERES_CODIGO.length)]
    );

    return {
      x: ((indice + 0.5) * ancho) / cantidad + (aleatorio() - 0.5) * 8,
      y: aleatorio() * (alto + longitud * CONFIG.codigo.lineaAlto),
      velocidad:
        CONFIG.codigo.velocidadMinima +
        aleatorio() *
          (CONFIG.codigo.velocidadMaxima - CONFIG.codigo.velocidadMinima),
      caracteres,
      color: aleatorio() < 0.16 ? paleta.cian : paleta.apagado,
      cambio: 0.6 + aleatorio() * 2.6,
      destello: aleatorio() * CONFIG.codigo.destelloMaximo,
      destelloActivo: aleatorio() < 0.3,
    };
  });
}

function crearSnippets(ancho, alto, aleatorio, paleta) {
  const posiciones = [
    { x: 0.07, y: 0.2 },
    { x: 0.8, y: 0.34 },
    { x: 0.13, y: 0.64 },
    { x: 0.73, y: 0.8 },
    { x: 0.5, y: 0.09 },
  ];

  return CONFIG.snippets.textos.map((texto, indice) => ({
    texto,
    x: (posiciones[indice % posiciones.length]?.x ?? aleatorio()) * ancho,
    y: (posiciones[indice % posiciones.length]?.y ?? aleatorio()) * alto,
    tamano: 10 + Math.round(aleatorio() * 3),
    opacidad:
      CONFIG.snippets.opacidadMinima +
      aleatorio() *
        (CONFIG.snippets.opacidadMaxima - CONFIG.snippets.opacidadMinima),
    velocidad: 0.15 + aleatorio() * 0.35,
    fase: aleatorio() * TAU,
    color: aleatorio() < 0.35 ? paleta.cian : paleta.azulClaro,
  }));
}

/**
 * Inicializa el fondo sobre un canvas 2D.
 * Devuelve un controlador con `destruir()` para cancelar rAF y listeners.
 */
export function crearFondoTecnologico(canvas) {
  if (!canvas) {
    return { destruir() {} };
  }

  const contexto = canvas.getContext("2d", {
    alpha: true,
    desynchronized: true,
  });

  if (!contexto) {
    canvas.style.display = "none";
    return { destruir() {} };
  }

  const paleta = leerPaleta();
  const contenedor = canvas.closest(".tech-bg");
  const consultaMovimiento = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  );

  let ancho = 0;
  let alto = 0;
  let dpr = 1;
  let rutas = [];
  let pulsos = [];
  let nodos = [];
  let columnas = [];
  let snippets = [];
  let perfil = calcularPerfil(window.innerWidth || 1280, window.innerHeight || 800, null);
  let topeCalidad = null;
  let reducido = Boolean(consultaMovimiento?.matches);
  let animando = false;
  let listo = false;
  let rafId = 0;
  let ultimoFrame = 0;
  let tiempo = 0;
  let scrollActual = window.scrollY || 0;
  let temporizadorResize = 0;

  const mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    suaveX: 0,
    suaveY: 0,
    activo: false,
    inactivo: 0,
  };

  const monitor = {
    ventana: 0,
    frames: 0,
    segundosBajos: 0,
  };

  const marcarListo = () => {
    if (listo) return;
    listo = true;
    canvas.classList.add("is-ready");
    contenedor?.classList.add("is-ready");
  };

  const actualizarTamano = () => {
    const siguienteAncho = Math.max(1, canvas.clientWidth || window.innerWidth || 1);
    const siguienteAlto = Math.max(1, canvas.clientHeight || window.innerHeight || 1);
    const nuevoDpr = Math.min(
      window.devicePixelRatio || 1,
      perfil.dprMax
    );

    ancho = siguienteAncho;
    alto = siguienteAlto;
    dpr = nuevoDpr;

    const anchoFisico = Math.round(ancho * dpr);
    const altoFisico = Math.round(alto * dpr);
    if (canvas.width !== anchoFisico || canvas.height !== altoFisico) {
      canvas.width = anchoFisico;
      canvas.height = altoFisico;
    }

    contexto.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const reconstruirEscena = () => {
    perfil = calcularPerfil(
      Math.max(1, canvas.clientWidth || window.innerWidth || 1),
      Math.max(1, canvas.clientHeight || window.innerHeight || 1),
      topeCalidad
    );
    actualizarTamano();

    const aleatorio = crearAleatorio(CONFIG.semilla);
    rutas = CONFIG.circuito.activo
      ? crearRutasCircuito(ancho, alto, aleatorio, paleta)
      : [];
    pulsos = CONFIG.pulsos.activo
      ? crearPulsos(rutas, aleatorio, paleta, perfil.pulsos)
      : [];
    nodos = CONFIG.red.activo
      ? crearParticulas(ancho, alto, aleatorio, paleta, perfil.cantidadNodos)
      : [];
    columnas = perfil.codigo ? crearColumnas(ancho, alto, aleatorio, paleta) : [];
    snippets = perfil.snippets ? crearSnippets(ancho, alto, aleatorio, paleta) : [];

    canvas.dataset.calidad = ["baja", "media", "alta"][perfil.nivel];
    canvas.dataset.nodos = String(nodos.length);
    canvas.dataset.codigo = perfil.codigo ? "activo" : "inactivo";

    if (reducido || !animando) dibujarFrame(0, true);
  };

  const actualizarRed = (dt) => {
    const radioRaton = CONFIG.red.radioInfluenciaRaton;

    for (const nodo of nodos) {
      nodo.x += nodo.vx * dt;
      nodo.y += nodo.vy * dt;

      if (mouse.activo) {
        const dx = mouse.x - nodo.x;
        const dy = mouse.y - nodo.y;
        const distancia = Math.hypot(dx, dy);

        if (distancia > 0.1 && distancia < radioRaton) {
          const fuerza = (1 - distancia / radioRaton) * CONFIG.red.fuerzaRaton;
          const sentido =
            distancia < CONFIG.red.distanciaRepulsion ? -1 : nodo.sentido;
          nodo.x += (dx / distancia) * fuerza * sentido * dt;
          nodo.y += (dy / distancia) * fuerza * sentido * dt;
        }
      }

      if (nodo.x < -24) nodo.x = ancho + 24;
      if (nodo.x > ancho + 24) nodo.x = -24;
      if (nodo.y < -24) nodo.y = alto + 24;
      if (nodo.y > alto + 24) nodo.y = -24;
    }
  };

  const actualizarPulsos = (dt) => {
    for (const pulso of pulsos) {
      if (!pulso.activo) {
        pulso.espera -= dt;
        if (pulso.espera <= 0) activarPulso(pulso);
        continue;
      }

      pulso.distancia += pulso.velocidad * dt;
      if (!pulso.ruta || pulso.distancia > pulso.ruta.longitud) {
        pulso.activo = false;
        pulso.ruta = null;
        pulso.espera =
          CONFIG.pulsos.esperaMinima +
          Math.random() *
            (CONFIG.pulsos.esperaMaxima - CONFIG.pulsos.esperaMinima);
      }
    }
  };

  const actualizarCodigo = (dt) => {
    for (const columna of columnas) {
      columna.y += columna.velocidad * dt;
      columna.cambio -= dt;
      columna.destello -= dt;

      if (columna.cambio <= 0) {
        const indice = Math.floor(Math.random() * columna.caracteres.length);
        columna.caracteres[indice] =
          CARACTERES_CODIGO[Math.floor(Math.random() * CARACTERES_CODIGO.length)];
        columna.cambio = 0.6 + Math.random() * 2.6;
      }

      if (columna.destello <= 0) {
        columna.destelloActivo = Math.random() < 0.34;
        columna.destello =
          CONFIG.codigo.destelloMinimo +
          Math.random() *
            (CONFIG.codigo.destelloMaximo - CONFIG.codigo.destelloMinimo);
      }

      const alturaTexto = columna.caracteres.length * CONFIG.codigo.lineaAlto;
      if (columna.y - alturaTexto > alto + 20) {
        columna.y = -Math.random() * alto * 0.35;
        columna.caracteres = columna.caracteres.map(
          () =>
            CARACTERES_CODIGO[
              Math.floor(Math.random() * CARACTERES_CODIGO.length)
            ]
        );
      }
    }
  };

  const actualizar = (dt) => {
    tiempo += dt;

    if (mouse.activo) {
      mouse.inactivo -= dt;
      if (mouse.inactivo <= 0) mouse.activo = false;
    }

    const objetivoX = mouse.activo ? (mouse.x / ancho - 0.5) * 2 : 0;
    const objetivoY = mouse.activo ? (mouse.y / alto - 0.5) * 2 : 0;
    const suavizado = Math.min(1, dt * 2.4);
    mouse.suaveX += (objetivoX - mouse.suaveX) * suavizado;
    mouse.suaveY += (objetivoY - mouse.suaveY) * suavizado;

    if (CONFIG.red.activo) actualizarRed(dt);
    if (CONFIG.pulsos.activo) actualizarPulsos(dt);
    if (perfil.codigo && CONFIG.codigo.activo) actualizarCodigo(dt);
  };

  const dibujarRejilla = (desplazamientoX, desplazamientoY) => {
    const separacion = CONFIG.rejilla.separacion;
    contexto.save();
    contexto.translate(
      modulo(desplazamientoX, separacion),
      modulo(desplazamientoY, separacion)
    );
    contexto.strokeStyle = paleta.apagado;
    contexto.globalAlpha = CONFIG.rejilla.opacidad;
    contexto.lineWidth = 1;
    contexto.beginPath();

    for (let x = -separacion; x <= ancho + separacion; x += separacion) {
      contexto.moveTo(x, -separacion);
      contexto.lineTo(x, alto + separacion);
    }
    for (let y = -separacion; y <= alto + separacion; y += separacion) {
      contexto.moveTo(-separacion, y);
      contexto.lineTo(ancho + separacion, y);
    }

    contexto.stroke();
    contexto.restore();
  };

  const dibujarCircuito = (desplazamientoX, desplazamientoY) => {
    contexto.save();
    contexto.translate(desplazamientoX, desplazamientoY);
    contexto.lineCap = "square";
    contexto.lineJoin = "round";
    contexto.lineWidth = 1;

    for (const ruta of rutas) {
      contexto.strokeStyle = paleta.apagado;
      contexto.globalAlpha = CONFIG.circuito.opacidad;
      contexto.beginPath();
      contexto.moveTo(ruta.puntos[0].x, ruta.puntos[0].y);
      for (let indice = 1; indice < ruta.puntos.length; indice += 1) {
        contexto.lineTo(ruta.puntos[indice].x, ruta.puntos[indice].y);
      }
      contexto.stroke();

      if (ruta.tinte) {
        contexto.strokeStyle = ruta.tinte;
        contexto.globalAlpha = CONFIG.circuito.opacidad * 0.55;
        contexto.stroke();
      }
    }

    // Agrupa los nodos por color para reducir cambios de estado del canvas.
    const gruposNodos = new Map();
    for (const ruta of rutas) {
      const color = ruta.tinte || paleta.apagado;
      if (!gruposNodos.has(color)) gruposNodos.set(color, []);
      gruposNodos.get(color).push(...ruta.puntos);
    }

    for (const [color, puntos] of gruposNodos) {
      contexto.fillStyle = color;
      contexto.globalAlpha = CONFIG.circuito.opacidadNodos;
      contexto.beginPath();
      for (const punto of puntos) {
        contexto.moveTo(punto.x + 1.15, punto.y);
        contexto.arc(punto.x, punto.y, 1.15, 0, TAU);
      }
      contexto.fill();
    }

    contexto.restore();
  };

  const dibujarPulsos = (estatico) => {
    contexto.save();
    contexto.lineCap = "round";
    contexto.lineJoin = "round";

    for (let indice = 0; indice < pulsos.length; indice += 1) {
      const pulso = pulsos[indice];
      let ruta = pulso.ruta;
      let distancia = pulso.distancia;
      let color = pulso.color;

      if (estatico) {
        const rutasValidas = pulsos[indice]?.rutasDisponibles?.filter(
          (item) => item.longitud > 120
        );
        if (!rutasValidas?.length) continue;
        ruta = rutasValidas[indice % rutasValidas.length];
        distancia = ruta.longitud * (0.2 + ((indice * 29) % 60) / 100);
        color =
          indice % 3 === 0
            ? paleta.violeta
            : indice % 2 === 0
              ? paleta.azulClaro
              : paleta.cian;
      } else if (!pulso.activo) {
        continue;
      }

      if (!ruta) continue;

      const inicio = Math.max(0, distancia - CONFIG.pulsos.estela);
      const muestras = 5;
      let anterior = puntoEnRuta(ruta, inicio);

      for (let muestra = 1; muestra <= muestras; muestra += 1) {
        const proporcion = muestra / muestras;
        const siguiente = puntoEnRuta(
          ruta,
          inicio + (distancia - inicio) * proporcion
        );
        contexto.strokeStyle = color;
        contexto.globalAlpha = CONFIG.pulsos.opacidad * proporcion ** 1.6;
        contexto.lineWidth = 1 + proporcion * 0.7;
        contexto.beginPath();
        contexto.moveTo(anterior.x, anterior.y);
        contexto.lineTo(siguiente.x, siguiente.y);
        contexto.stroke();
        anterior = siguiente;
      }

      const cabeza = puntoEnRuta(ruta, distancia);
      contexto.fillStyle = color;
      contexto.globalAlpha = 0.12;
      contexto.beginPath();
      contexto.arc(cabeza.x, cabeza.y, 7.5, 0, TAU);
      contexto.fill();
      contexto.globalAlpha = 0.55;
      contexto.beginPath();
      contexto.arc(cabeza.x, cabeza.y, 1.35, 0, TAU);
      contexto.fill();
    }

    contexto.restore();
  };

  const dibujarConexiones = (estatico) => {
    const maxDistancia = perfil.movil
      ? CONFIG.red.distanciaMovil
      : CONFIG.red.distancia;

    contexto.save();
    contexto.lineWidth = 1;

    // Agrupa las conexiones en tres niveles de opacidad según la distancia.
    // Así se mantiene el degradado visual con muchas menos llamadas a stroke().
    const cubos = [[], [], []];
    for (let primero = 0; primero < nodos.length; primero += 1) {
      const nodoA = nodos[primero];

      for (let segundo = primero + 1; segundo < nodos.length; segundo += 1) {
        const nodoB = nodos[segundo];
        const dx = nodoA.x - nodoB.x;
        const dy = nodoA.y - nodoB.y;
        const distancia = Math.hypot(dx, dy);

        if (distancia >= maxDistancia) continue;

        const cercania = 1 - distancia / maxDistancia;
        const cubo = cercania > 0.66 ? 2 : cercania > 0.33 ? 1 : 0;
        cubos[cubo].push(nodoA.x, nodoA.y, nodoB.x, nodoB.y);
      }
    }

    contexto.strokeStyle = paleta.cian;
    for (let cubo = 0; cubo < cubos.length; cubo += 1) {
      const lineas = cubos[cubo];
      if (!lineas.length) continue;

      contexto.globalAlpha =
        CONFIG.red.opacidadConexion * [0.35, 0.65, 1][cubo];
      contexto.beginPath();
      for (let indice = 0; indice < lineas.length; indice += 4) {
        contexto.moveTo(lineas[indice], lineas[indice + 1]);
        contexto.lineTo(lineas[indice + 2], lineas[indice + 3]);
      }
      contexto.stroke();
    }

    if (!estatico && mouse.activo) {
      // Halo y líneas hacia el cursor para reforzar la sensación de red viva.
      contexto.globalAlpha = 0.035;
      contexto.fillStyle = paleta.cian;
      contexto.beginPath();
      contexto.arc(mouse.x, mouse.y, 130, 0, TAU);
      contexto.fill();

      contexto.strokeStyle = paleta.cian;
      contexto.globalAlpha = CONFIG.red.opacidadConexionRaton;
      contexto.beginPath();
      for (const nodo of nodos) {
        const dx = mouse.x - nodo.x;
        const dy = mouse.y - nodo.y;
        const distancia = Math.hypot(dx, dy);
        if (distancia >= CONFIG.red.distanciaRaton) continue;
        contexto.moveTo(nodo.x, nodo.y);
        contexto.lineTo(mouse.x, mouse.y);
      }
      contexto.stroke();
    }

    contexto.restore();
  };

  const dibujarNodos = (estatico) => {
    const tiempoRed = estatico ? 0 : tiempo;
    contexto.save();

    for (const nodo of nodos) {
      const pulsoAlfa = 0.88 + Math.sin(tiempoRed * 0.7 + nodo.fase) * 0.12;

      if (nodo.brillo) {
        contexto.fillStyle = nodo.color;
        contexto.globalAlpha = 0.055;
        contexto.beginPath();
        contexto.arc(nodo.x, nodo.y, nodo.radio * 4.2, 0, TAU);
        contexto.fill();
      }

      contexto.fillStyle = nodo.color;
      contexto.globalAlpha = nodo.alfa * pulsoAlfa;
      contexto.beginPath();
      contexto.arc(nodo.x, nodo.y, nodo.radio, 0, TAU);
      contexto.fill();
    }

    contexto.restore();
  };

  const dibujarCodigo = (estatico) => {
    const desplazamiento = estatico
      ? 0
      : scrollActual * CONFIG.codigo.desplazamientoScroll;
    const recorrido = alto + 120;
    contexto.save();
    contexto.font = `11px ${FUENTE_MONO}`;
    contexto.textBaseline = "top";

    for (const columna of columnas) {
      let y = columna.y - desplazamiento;
      y = modulo(y + 120, recorrido) - 120;

      for (let indice = 0; indice < columna.caracteres.length; indice += 1) {
        const posicionY = y - indice * CONFIG.codigo.lineaAlto;
        if (posicionY < -CONFIG.codigo.lineaAlto || posicionY > alto + 20) {
          continue;
        }

        const esCabeza = indice === 0;
        const alfa =
          CONFIG.codigo.opacidadMax *
          (1 - indice / columna.caracteres.length) *
          (esCabeza ? 0.9 : 0.7);

        contexto.fillStyle =
          esCabeza && columna.destelloActivo ? paleta.cian : columna.color;
        contexto.globalAlpha = esCabeza && columna.destelloActivo
          ? CONFIG.codigo.opacidadMax
          : alfa;
        contexto.fillText(columna.caracteres[indice], columna.x, posicionY);
      }
    }

    contexto.restore();
  };

  const dibujarSnippets = (estatico) => {
    const tiempoSnippets = estatico ? 0 : tiempo;
    const desplazamiento = estatico
      ? 0
      : scrollActual * CONFIG.snippets.desplazamientoScroll;

    contexto.save();
    contexto.textBaseline = "middle";

    for (const snippet of snippets) {
      const derivaX = estatico
        ? 0
        : Math.sin(tiempoSnippets * snippet.velocidad + snippet.fase) * 14;
      const derivaY = estatico
        ? 0
        : Math.cos(tiempoSnippets * snippet.velocidad * 0.7 + snippet.fase) * 8;
      const x =
        modulo(
          snippet.x + derivaX + mouse.suaveX * CONFIG.parallax.raton * 0.3 + 120,
          ancho + 240
        ) - 120;
      const y =
        modulo(
          snippet.y + derivaY - desplazamiento + mouse.suaveY * 10 + 60,
          alto + 120
        ) - 60;

      contexto.font = `${snippet.tamano}px ${FUENTE_MONO}`;
      contexto.fillStyle = snippet.color;
      contexto.globalAlpha = snippet.opacidad;
      contexto.fillText(snippet.texto, x, y);
    }

    contexto.restore();
  };

  const dibujarFrame = (dt, estatico) => {
    if (!ancho || !alto) return;

    contexto.setTransform(dpr, 0, 0, dpr, 0, 0);
    contexto.clearRect(0, 0, ancho, alto);

    const parallaxX = mouse.suaveX * CONFIG.parallax.raton;
    const parallaxY = mouse.suaveY * CONFIG.parallax.raton;
    const scrollCircuito = estatico
      ? 0
      : Math.sin(scrollActual * CONFIG.parallax.circuitoScroll) * 10;

    if (CONFIG.rejilla.activo) {
      dibujarRejilla(
        parallaxX * CONFIG.parallax.circuitoRaton,
        parallaxY * CONFIG.parallax.circuitoRaton +
          scrollActual * CONFIG.rejilla.desplazamientoScroll
      );
    }

    if (CONFIG.circuito.activo) {
      dibujarCircuito(
        parallaxX * CONFIG.parallax.circuitoRaton,
        parallaxY * CONFIG.parallax.circuitoRaton + scrollCircuito
      );
    }

    if (CONFIG.pulsos.activo) dibujarPulsos(estatico);
    if (CONFIG.red.activo) {
      dibujarConexiones(estatico);
      dibujarNodos(estatico);
    }
    if (perfil.codigo && CONFIG.codigo.activo) dibujarCodigo(estatico);
    if (perfil.snippets && CONFIG.snippets.activo) {
      dibujarSnippets(estatico);
    }

    contexto.globalAlpha = 1;
    marcarListo();
  };

  const degradarCalidad = () => {
    if (perfil.nivel <= 0) return;
    topeCalidad = perfil.nivel - 1;
    perfil = calcularPerfil(ancho, alto, topeCalidad);
    monitor.ventana = 0;
    monitor.frames = 0;
    monitor.segundosBajos = 0;
    reconstruirEscena();
  };

  const evaluarRendimiento = (dt) => {
    if (perfil.fps < 50) return;

    monitor.ventana += dt;
    monitor.frames += 1;

    if (monitor.ventana < 1) return;

    const fps = monitor.frames / monitor.ventana;
    monitor.ventana = 0;
    monitor.frames = 0;
    canvas.dataset.fps = String(Math.round(fps));

    if (fps < CONFIG.rendimiento.umbralFps) {
      monitor.segundosBajos += 1;
    } else {
      monitor.segundosBajos = 0;
    }

    if (monitor.segundosBajos >= CONFIG.rendimiento.segundosBajos) {
      degradarCalidad();
    }
  };

  const bucleAnimacion = (ahora) => {
    if (!animando) return;

    rafId = requestAnimationFrame(bucleAnimacion);

    const intervalo = 1000 / perfil.fps;
    if (ahora - ultimoFrame < intervalo * 0.8) return;

    const dt = Math.min((ahora - ultimoFrame) / 1000, 0.08);
    ultimoFrame = ahora;

    actualizar(dt);
    evaluarRendimiento(dt);
    dibujarFrame(dt, false);
  };

  const iniciar = () => {
    if (animando || reducido || document.hidden) return;
    animando = true;
    ultimoFrame = performance.now();
    rafId = requestAnimationFrame(bucleAnimacion);
  };

  const detener = () => {
    animando = false;
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const alMoverRaton = (evento) => {
    if (evento.pointerType && evento.pointerType !== "mouse") return;
    mouse.x = evento.clientX;
    mouse.y = evento.clientY;
    mouse.activo = true;
    mouse.inactivo = 3.2;
  };

  const alSalirRaton = () => {
    mouse.activo = false;
  };

  const alHacerScroll = () => {
    scrollActual = window.scrollY || 0;
  };

  const alCambiarVisibilidad = () => {
    if (document.hidden) {
      detener();
      return;
    }

    if (reducido) {
      dibujarFrame(0, true);
    } else {
      iniciar();
    }
  };

  const alCambiarMovimiento = (evento) => {
    reducido = evento.matches;
    if (reducido) {
      detener();
      dibujarFrame(0, true);
    } else {
      iniciar();
    }
  };

  const alRedimensionar = () => {
    window.clearTimeout(temporizadorResize);
    temporizadorResize = window.setTimeout(() => {
      reconstruirEscena();
      if (!reducido && !animando) iniciar();
    }, CONFIG.rendimiento.tiempoDebounceResize);
  };

  const observador = new ResizeObserver(alRedimensionar);
  observador.observe(canvas);

  document.addEventListener("pointermove", alMoverRaton, { passive: true });
  document.addEventListener("pointerleave", alSalirRaton, { passive: true });
  window.addEventListener("blur", alSalirRaton);
  window.addEventListener("scroll", alHacerScroll, { passive: true });
  document.addEventListener("visibilitychange", alCambiarVisibilidad);
  consultaMovimiento?.addEventListener?.("change", alCambiarMovimiento);

  reconstruirEscena();
  if (reducido) {
    dibujarFrame(0, true);
    marcarListo();
  } else {
    iniciar();
  }

  return {
    destruir() {
      detener();
      window.clearTimeout(temporizadorResize);
      observador.disconnect();
      document.removeEventListener("pointermove", alMoverRaton);
      document.removeEventListener("pointerleave", alSalirRaton);
      window.removeEventListener("blur", alSalirRaton);
      window.removeEventListener("scroll", alHacerScroll);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
      consultaMovimiento?.removeEventListener?.("change", alCambiarMovimiento);
      canvas.classList.remove("is-ready");
      contenedor?.classList.remove("is-ready");
      rutas = [];
      pulsos = [];
      nodos = [];
      columnas = [];
      snippets = [];
    },
  };
}
