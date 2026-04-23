AOS.init();

const preguntas = [
  { pregunta: "¿Qué significa HTML?", opciones: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language"], respuesta: 0 },

  { pregunta: "¿Qué propiedad de CSS cambia el color del texto?", opciones: ["background-color", "color", "font-style"], respuesta: 1 },

  { pregunta: "¿Cuál es el lenguaje de programación del navegador?", opciones: ["Python", "Java", "JavaScript"], respuesta: 2 },

  { pregunta: "¿Qué etiqueta HTML se usa para enlazar un archivo CSS?", opciones: ["script", "link", "style"], respuesta: 1 },

  { pregunta: "¿Qué método se usa para seleccionar un elemento por ID en JavaScript?", opciones: ["getElementById", "querySelectorAll", "getElementsByClass"], respuesta: 0 },

  { pregunta: "¿Qué hace la propiedad 'display: none' en CSS?", opciones: ["Oculta el elemento", "Lo hace transparente", "Lo mueve fuera de pantalla"], respuesta: 0 },

  { pregunta: "¿Qué librería se usa para animaciones al hacer scroll?", opciones: ["Bootstrap", "AOS", "jQuery"], respuesta: 1 },

  { pregunta: "¿Qué hace 'console.log()'?", opciones: ["Muestra datos en consola", "Guarda datos", "Borra datos"], respuesta: 0 },

  { pregunta: "¿Qué es una variable en programación?", opciones: ["Un valor fijo", "Un contenedor de datos", "Un error"], respuesta: 1 },

  { pregunta: "¿Qué símbolo se usa para comentarios en JavaScript?", opciones: ['//', '!-- --', '#'], respuesta: 0 },

  { pregunta: "¿Qué método convierte texto a número en JS?", opciones: ["parseInt()", "toString()", "join()"], respuesta: 0 },

  { pregunta: "¿Qué evento se usa para detectar un click?", opciones: ["onhover", "onclick", "onchange"], respuesta: 1 },

  { pregunta: "¿Qué estructura se usa para repetir código?", opciones: ["if", "for", "switch"], respuesta: 1 },

  { pregunta: "¿Qué es Bootstrap?", opciones: ["Un lenguaje", "Un framework CSS", "Un servidor"], respuesta: 1 },

  { pregunta: "¿Qué hace 'let' en JavaScript?", opciones: ["Declara una variable", "Crea una función", "Importa librerías"], respuesta: 0 },

  { pregunta: "¿Qué método agrega elementos a un array?", opciones: ["push()", "pop()", "shift()"], respuesta: 0 },

  { pregunta: "¿Qué hace '===' en JavaScript?", opciones: ["Comparación estricta", "Asignación", "Suma"], respuesta: 0 },

  { pregunta: "¿Qué es una función?", opciones: ["Un bucle", "Un bloque de código reutilizable", "Un estilo CSS"], respuesta: 1 },

  { pregunta: "¿Qué etiqueta HTML crea un botón?", opciones: ["btn", "button", "input"], respuesta: 1 },

  { pregunta: "¿Qué hace 'addEventListener'?", opciones: ["Elimina eventos", "Escucha eventos", "Crea variables"], respuesta: 1 }
];

let puntaje = 0;
let tiempo = 600;
let temporizador;
let jugador = "";
let preguntaActual = 0;
let respuestasUsuario = Array(preguntas.length).fill(null);

// Validación
$("#playerForm").on("submit", function(e) {
  e.preventDefault();
  jugador = $("#playerName").val().trim();

  if (jugador === "") {
    Swal.fire({
      title: "Campo vacío",
      text: "Por favor ingresa tu nombre antes de comenzar.",
      icon: "warning",
      confirmButtonText: "Entendido"
    });
    return;
  }

  $("#playerForm").hide();
  $("#quizContainer").removeClass("d-none");
  $("#timer").removeClass("d-none");
  mostrarPregunta(preguntaActual);
  iniciarTemporizador();
});

function mostrarPregunta(index) {
  const container = $("#questionContainer");
  container.empty();
  const q = preguntas[index];

  let opcionesHTML = q.opciones.map((op, i) =>
    `<div class="form-check">
      <input class="form-check-input" type="radio" name="q${index}" value="${i}" ${respuestasUsuario[index] == i ? "checked" : ""}>
      <label class="form-check-label">${op}</label>
    </div>`
  ).join("");

  container.append(`
    <div class="mb-3" data-aos="fade-right">
      <p><strong>${q.pregunta}</strong></p>
      ${opcionesHTML}
    </div>
  `);

  // Control de botones
    $("#prevBtn").prop("disabled", index === 0);

    if (index === preguntas.length - 1) {
        $("#nextBtn").hide();
        $("#finishBtn").removeClass("d-none").show();
    } else {
        $("#nextBtn").show();
        $("#finishBtn").hide();
    }
    AOS.refresh();
}

function iniciarTemporizador() {
  clearInterval(temporizador);
  temporizador = setInterval(() => {
    tiempo--;

    let minutos = Math.floor(tiempo / 60);
    let segundos = tiempo % 60;

    $("#time").text(`${minutos}:${segundos < 10 ? "0" + segundos : segundos}`);

    if (tiempo <= 0) {
      clearInterval(temporizador);
      finalizarCuestionario();
    }
  }, 1000);
}

function finalizarCuestionario() {
  clearInterval(temporizador);
  puntaje = 0;

  let resultadoHTML = "";

  let i = 0;
  while (i < preguntas.length) {
    let correcta = preguntas[i].respuesta;
    let usuario = respuestasUsuario[i];

    let esCorrecta = parseInt(usuario) === correcta;

    if (esCorrecta) puntaje++;

    resultadoHTML += `
      <div class="mb-3 p-3 border rounded ${esCorrecta ? 'bg-success text-white' : 'bg-danger text-white'}">
        <p><strong>${preguntas[i].pregunta}</strong></p>
        <p>Tu respuesta: ${usuario !== null ? preguntas[i].opciones[usuario] : "No respondida"}</p>
        <p>Respuesta correcta: ${preguntas[i].opciones[correcta]}</p>
      </div>
    `;

    i++;
  }

  $("#quizContainer").addClass("d-none");
  $("#timer").addClass("d-none");

  $("#resultList").html(`
    <h4>${jugador}, tu puntuación es ${puntaje}/${preguntas.length}</h4>
    ${resultadoHTML}
  `);

  $("#resultContainer").removeClass("d-none");
}

// Botones de navegación
$("#nextBtn").on("click", function() {
  const respuesta = $(`input[name="q${preguntaActual}"]:checked`).val();
  if (respuesta !== undefined) respuestasUsuario[preguntaActual] = respuesta;
  preguntaActual++;
  mostrarPregunta(preguntaActual);
});

$("#prevBtn").on("click", function() {
  const respuesta = $(`input[name="q${preguntaActual}"]:checked`).val();
  if (respuesta !== undefined) respuestasUsuario[preguntaActual] = respuesta;
  preguntaActual--;
  mostrarPregunta(preguntaActual);
});

$("#finishBtn").on("click", function() {
  const respuesta = $(`input[name="q${preguntaActual}"]:checked`).val();
  if (respuesta !== undefined) respuestasUsuario[preguntaActual] = respuesta;
  finalizarCuestionario();
});

$("#retryBtn").on("click", function() {
  preguntaActual = 0;
  respuestasUsuario.fill(null);
  tiempo = preguntas.length * 30;
  puntaje = 0;

  $("#resultContainer").addClass("d-none");
  $("#quizContainer").removeClass("d-none");
  $("#timer").removeClass("d-none");

  mostrarPregunta(preguntaActual);
  iniciarTemporizador();
});