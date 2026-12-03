// Utils
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}


/* =========================
   ELEMENTOS DEL CHAT
========================= */

const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const closeChat = document.getElementById("closeChat");
const openChat = document.getElementById("openChat");

const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const quickQuestions = document.getElementById("quickQuestions");


/* =========================
   ABRIR Y CERRAR CHAT
========================= */

function abrirChat() {
    chatWindow.classList.add("active");
    chatToggle.style.display = "none";

    userInput.focus();
}

function cerrarChat() {
    chatWindow.classList.remove("active");
    chatToggle.style.display = "block";
}

chatToggle.addEventListener("click", abrirChat);

closeChat.addEventListener("click", cerrarChat);

openChat.addEventListener("click", abrirChat);


/* =========================
   MOSTRAR MENSAJES
========================= */

function agregarMensaje(texto, tipo,variante = "") {

    const mensaje = document.createElement("div");

    mensaje.classList.add("message");

    if (tipo === "usuario") {

        mensaje.classList.add("user-message");

    } else {

        mensaje.classList.add("bot-message");

        const avatar = document.createElement("div");

        avatar.classList.add("message-avatar");

        const icono = document.createElement("i");

        icono.classList.add("fa-solid", "fa-robot");

        avatar.appendChild(icono);

        mensaje.appendChild(avatar);
    }

    const contenido = document.createElement("div");

    contenido.classList.add("message-content");
    switch(variante){
        case "error":
            contenido.classList.add("error");
            break;
        case "alerta":
            contenido.classList.add("alerta");
         break;
    }

    // Permite mostrar respuestas en varios párrafos.
    const parrafos = texto.split("\n\n");

    parrafos.forEach(textoParrafo => {

        const parrafo = document.createElement("p");

        parrafo.textContent = textoParrafo;

        contenido.appendChild(parrafo);
    });

    mensaje.appendChild(contenido);

    chatMessages.appendChild(mensaje);

    // Lleva el chat hasta el mensaje más reciente.
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


/* =========================
   INDICADOR DE ESCRITURA
========================= */

function mostrarEscribiendo() {

    const indicador = document.createElement("div");

    indicador.classList.add("message", "bot-message");

    indicador.id = "typingIndicator";

    const avatar = document.createElement("div");

    avatar.classList.add("message-avatar");

    avatar.innerHTML = '<i class="fa-solid fa-robot"></i>';

    const puntos = document.createElement("div");

    puntos.classList.add("message-content", "typing");

    puntos.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;

    indicador.appendChild(avatar);
    indicador.appendChild(puntos);

    chatMessages.appendChild(indicador);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


function ocultarEscribiendo() {

    const indicador = document.getElementById("typingIndicator");

    if (indicador) {
        indicador.remove();
    }
}


/* =========================
   RESPUESTAS SIMULADAS
========================= */

function obtenerRespuesta(mensaje) {

    const pregunta = mensaje.toLowerCase();

    // PLANES
    if (
        pregunta.includes("plan") ||
        pregunta.includes("precio") ||
        pregunta.includes("precios") ||
        pregunta.includes("membresía") ||
        pregunta.includes("mensual") ||
        pregunta.includes("trimestral") ||
        pregunta.includes("anual")
    ) {

        return `
            ¡Claro! Tenemos tres opciones de membresía:

            Plan mensual: $99.000.

            Plan trimestral: $249.000.

            Plan anual: $899.000.

            Puedes consultar todos los detalles en nuestra sección de planes. ¿Cuál te interesa?
        `;
    }


    // CLASES
    if (
        pregunta.includes("clase") ||
        pregunta.includes("spinning") ||
        pregunta.includes("funcional") ||
        pregunta.includes("musculación") ||
        pregunta.includes("musculacion")
    ) {

        return `
            ¡Tenemos varias opciones para ti! 💪

            Spinning: ideal para mejorar tu resistencia cardiovascular.

            Musculación: perfecta para desarrollar fuerza y masa muscular.

            Funcional: ejercicios dinámicos para mejorar tu condición física.

            ¿Te gustaría conocer los horarios de nuestras clases?
        `;
    }


    // HORARIOS
    if (
        pregunta.includes("horario") ||
        pregunta.includes("hora") ||
        pregunta.includes("mañana") ||
        pregunta.includes("tarde") ||
        pregunta.includes("noche")
    ) {

        return `
            Nuestro horario de atención es:

            Lunes a viernes: 5:00 a. m. - 10:00 p. m.

            Sábados: 7:00 a. m. - 6:00 p. m.

            Domingos y festivos: 8:00 a. m. - 2:00 p. m.

            ¡Te esperamos para entrenar!
        `;
    }


    // INSCRIPCIÓN
    if (
        pregunta.includes("inscrib") ||
        pregunta.includes("registr") ||
        pregunta.includes("quiero entrenar") ||
        pregunta.includes("comenzar") ||
        pregunta.includes("empezar")
    ) {

        return `
            ¡Qué bueno que quieras comenzar! 🔥

            Para iniciar tu inscripción, puedes elegir una membresía en nuestra sección de planes.

            Si necesitas ayuda para elegir, puedo recomendarte una opción según tus objetivos.

            ¿Buscas ganar masa muscular, mejorar tu resistencia o simplemente mantenerte activo?
        `;
    }


    // OBJETIVOS
    if (
        pregunta.includes("masa muscular") ||
        pregunta.includes("ganar músculo") ||
        pregunta.includes("ganar musculo") ||
        pregunta.includes("fuerza")
    ) {

        return `
            ¡Excelente objetivo!

            Para desarrollar masa muscular, te recomendamos combinar entrenamiento de fuerza, una alimentación adecuada y descanso.

            En KINNESIO puedes utilizar nuestra zona de musculación y consultar por acompañamiento de nuestros entrenadores.
        `;
    }


    if (
        pregunta.includes("bajar de peso") ||
        pregunta.includes("perder peso") ||
        pregunta.includes("adelgazar") ||
        pregunta.includes("quemar grasa")
    ) {

        return `
            ¡Vamos con toda! 💪

            Puedes combinar entrenamiento cardiovascular, ejercicios de fuerza y hábitos saludables.

            Nuestras clases de spinning y funcional pueden ser una buena alternativa para comenzar.
        `;
    }


    // UBICACIÓN
    if (
        pregunta.includes("ubicación") ||
        pregunta.includes("ubicacion") ||
        pregunta.includes("dirección") ||
        pregunta.includes("direccion") ||
        pregunta.includes("dónde") ||
        pregunta.includes("donde")
    ) {

        return `
            Estamos ubicados en Medellín, Colombia.

            En esta maqueta todavía no tenemos una dirección específica configurada.

            ¡Pronto podrás consultar nuestra ubicación exacta!
        `;
    }


    // SALUDO
    if (
        pregunta.includes("hola") ||
        pregunta.includes("buenos días") ||
        pregunta.includes("buenas") ||
        pregunta.includes("buenas tardes")
    ) {

        return `
            ¡Hola! 👋

            Bienvenido a KINNESIO.

            Estoy aquí para ayudarte con nuestros planes, clases, horarios e inscripciones.
        `;
    }


    // RESPUESTA POR DEFECTO
    return `
        ¡Gracias por escribirnos!

        Todavía estoy aprendiendo a responder esa pregunta.

        Por ahora puedo ayudarte con información sobre planes, clases, horarios e inscripciones.

        ¿Qué te gustaría consultar?

        Si necesitas algo mas especifico contactate con un entrenador para recibir toda la informacion.
    `;
}


/* =========================
   PROCESAR MENSAJE
========================= */

function procesarMensaje(texto) {

    const mensaje = texto.trim();

    if (mensaje === "") {
        return;
    }

    // Mostrar mensaje del cliente.
    agregarMensaje(mensaje, "usuario");

    // Limpiar campo de texto.
    userInput.value = "";

    // Ocultar preguntas sugeridas.
    quickQuestions.style.display = "none";

    // Simular que la IA está pensando.
    mostrarEscribiendo();

    // Simular respuesta después de un pequeño tiempo.
    setTimeout(() => {

        ocultarEscribiendo();

        const tipo = getRandomInt(0,5);
        let variante = "";
        let respuesta = "Error 500: No se pudo completar tu solicitud.";

        // 2/5 == Error, 1/5 == Alerta
        switch (tipo) {
            case 1:
            case 2:
                variante = "error";
            break;
            case 3:
                respuesta = "⚠️ Hay un problema de conexión, inténtalo de nuevo."
                variante = "alerta";
                break;
            default:
                respuesta = obtenerRespuesta(mensaje);
                break;
        }

        agregarMensaje(respuesta, "bot", variante);

    }, 1000);
}


/* =========================
   ENVIAR MENSAJE
========================= */

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const mensaje = userInput.value;

    procesarMensaje(mensaje);
});


/* =========================
   PREGUNTAS SUGERIDAS
========================= */

quickQuestions.addEventListener("click", function(event) {

    const boton = event.target.closest("button");

    if (!boton) {
        return;
    }

    const pregunta = boton.dataset.question;

    procesarMensaje(pregunta);
});


/* =========================
   BOTONES DE PLANES
========================= */

const botonesPlanes = document.querySelectorAll(".plan-button");

botonesPlanes.forEach(boton => {

    boton.addEventListener("click", function() {

        const plan = boton.dataset.plan;

        abrirChat();

        procesarMensaje(
            `Estoy interesado en el plan ${plan}`
        );

    });

});
