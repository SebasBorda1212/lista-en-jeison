const form = document.getElementById('registroForm');
const descripcion = document.getElementById('descripcion');
const contador = document.getElementById('contador');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const resetBtn = document.getElementById('btnReset');

// 🟢 Campos que cuentan para la barra de progreso (SIN el checkbox)
const camposProgreso = ['nombre', 'apellido', 'email', 'fecha', 'genero'];

// 🟢 Contador de caracteres
descripcion.addEventListener('input', () => {
  contador.textContent = `${descripcion.value.length}/150 caracteres`;
  actualizarProgreso();
});

// 🟢 Función para mostrar error
function mostrarError(idCampo, mensaje) {
  const error = document.getElementById(`error-${idCampo}`);
  const campo = document.getElementById(idCampo);
  error.textContent = mensaje;
  error.style.display = 'block';
  campo.classList.add('input-error');
}

// 🟢 Función para limpiar error
function limpiarError(idCampo) {
  const error = document.getElementById(`error-${idCampo}`);
  const campo = document.getElementById(idCampo);
  error.style.display = 'none';
  campo.classList.remove('input-error');
}

// 🟢 Validación en tiempo real
camposProgreso.forEach(id => {
  const campo = document.getElementById(id);
  campo.addEventListener('input', () => {
    limpiarError(id);
    actualizarProgreso();
  });
  campo.addEventListener('change', () => {
    limpiarError(id);
    actualizarProgreso();
  });
});

// 🟦 Función para actualizar la barra de progreso
function actualizarProgreso() {
  let completados = 0;

  if (document.getElementById('nombre').value.trim().length >= 2) completados++;
  if (document.getElementById('apellido').value.trim().length >= 2) completados++;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('email').value)) completados++;
  if (document.getElementById('fecha').value) completados++;
  if (document.getElementById('genero').value) completados++;

  const porcentaje = Math.round((completados / camposProgreso.length) * 100);
  progressBar.style.width = `${porcentaje}%`;
  progressText.textContent = `${porcentaje}% completado`;

  progressBar.style.backgroundColor = porcentaje === 100 ? "#2E7D32" : "#0D47A1";
}

// 🟢 Botón "Borrar" — reinicia barra y texto
resetBtn.addEventListener('click', () => {
  setTimeout(() => {
    progressBar.style.width = "0%";
    progressBar.style.backgroundColor = "white";
    progressText.textContent = "0% completado";
    contador.textContent = "0/150 caracteres";
  }, 100);
});

// 🟢 Evento enviar
form.addEventListener('submit', function (e) {
  e.preventDefault();
  let valido = true;

  const nombre = document.getElementById('nombre');
  const apellido = document.getElementById('apellido');
  const email = document.getElementById('email');
  const fecha = document.getElementById('fecha');
  const genero = document.getElementById('genero');
  const terminos = document.getElementById('terminos');

  // Validaciones
  if (nombre.value.trim().length < 2) {
    mostrarError('nombre', 'Por favor ingresa un nombre válido.');
    valido = false;
  }

  if (apellido.value.trim().length < 2) {
    mostrarError('apellido', 'Por favor ingresa un apellido válido.');
    valido = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    mostrarError('email', 'Por favor ingresa un correo electrónico válido.');
    valido = false;
  }

  if (!fecha.value) {
    mostrarError('fecha', 'Selecciona una fecha válida.');
    valido = false;
  }

  if (!genero.value) {
    mostrarError('genero', 'Selecciona una opción.');
    valido = false;
  }

  if (!terminos.checked) {
    document.getElementById('error-terminos').style.display = 'block';
    valido = false;
  }

  if (!valido) return;

  // Crear y descargar JSON
  const datos = {
    nombre: nombre.value.trim(),
    apellido: apellido.value.trim(),
    email: email.value.trim(),
    fechaNacimiento: fecha.value,
    genero: genero.value,
    pais: document.getElementById('pais').value.trim(),
    descripcion: descripcion.value.trim(),
    fechaRegistro: new Date().toLocaleString()
  };

  const jsonString = JSON.stringify(datos, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const enlace = document.createElement("a");
  enlace.href = URL.createObjectURL(blob);
  enlace.download = `registro_${datos.nombre}_${datos.apellido}.json`;
  enlace.click();

  form.reset();
  contador.textContent = "0/150 caracteres";
  progressBar.style.width = "0%";
  progressBar.style.backgroundColor = "white";
  progressText.textContent = "0% completado";
  alert('✅ Registro exitoso. Tu archivo JSON se descargó correctamente.');
});
