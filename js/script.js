const usuarios = [
    { id: 1, usuario: "Admin", cargo: "Jefe de Proyecto", password: "2468" },
    { id: 2, usuario: "Soriannys Avilez", cargo: "Programador A1", password: "12345" },
    { id: 3, usuario: "Javier Pisfil", cargo: "Programador A2", password: "abc123" },
    { id: 4, usuario: "Victor Herrera", cargo: "Programador A3", password: "clave789" },
    { id: 5, usuario: "Edmer Aguirre", cargo: "Programador A4", password: "clave123" }
];

// ==========================================================================
// 2. ELEMENTOS DEL DOM
// ==========================================================================
const loginSection = document.getElementById("login");
const appSection = document.getElementById("app");
const inputUsuario = document.getElementById("usuario");
const inputPassword = document.getElementById("password");
const mensajeError = document.getElementById("mensajeError");
const nombreUsuarioDOM = document.getElementById("nombreUsuario");

const selectCategoria = document.getElementById("categoria");
const contenedorAsignar = document.getElementById("contenedor-asignar");
//const selectAsignar = document.getElementById("asignar");

const formTarea = document.getElementById("formTarea");
const listaTareasPersonales = document.getElementById("listaTareasPersonales");
const listaTareasEstudio = document.getElementById("listaTareasEstudio"); // Agregado para Estudio
const listaTareasEquipo = document.getElementById("listaTareasEquipo");
const listaMiDia = document.getElementById("listaMiDia");
const fechaHoyDOM = document.getElementById("fechaHoy");

const tituloMes = document.getElementById("tituloMes");
const calendarioGrid = document.getElementById("calendarioGrid");
const diasSemanaContenedor = document.getElementById("diasSemana");

// Variables Globales
let tareas = JSON.parse(localStorage.getItem('tareas')) || [];
function guardarEnStorage() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}
let fechaCalendario = new Date();
let mesActual = fechaCalendario.getMonth();
let anioActual = fechaCalendario.getFullYear();

const hoy = new Date();

const anioLocal = hoy.getFullYear();
const mesLocal = String(hoy.getMonth() + 1).padStart(2, '0');
const diaLocal = String(hoy.getDate()).padStart(2, '0');
const fechaFormatoInput = `${anioLocal}-${mesLocal}-${diaLocal}`;

fechaHoyDOM.textContent = hoy.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

// ==========================================================================
// 3. LÓGICA DE INICIO Y CIERRE DE SESIÓN
// ==========================================================================
function iniciarSesion() {
    const userValue = inputUsuario.value.trim();
    const passValue = inputPassword.value.trim();

    const acceso = usuarios.find(user => user.usuario === userValue && user.password === passValue);

    if (acceso) {
        loginSection.style.display = "none";
        appSection.style.display = "flex";
        nombreUsuarioDOM.textContent = acceso.usuario;
        mensajeError.textContent = ""; 
    } else {
        mensajeError.textContent = "Usuario o contraseña incorrectos";
    }
}

function cerrarSesion() {
    appSection.style.display = "none";
    loginSection.style.display = "block";
    inputUsuario.value = "";
    inputPassword.value = "";
    mensajeError.textContent = "";
    nombreUsuarioDOM.textContent = "USUARIO";
}

// Lógica para marcar menú activo
const enlaces = document.querySelectorAll(".nav-seccion");
enlaces.forEach(enlace => {
    enlace.addEventListener("click", function(){
        enlaces.forEach(a => a.classList.remove("activo"));
        this.classList.add("activo");
    });
});

// ==========================================================================
// 4. LÓGICA DEL FORMULARIO (Mostrar/Ocultar Asignar)
// ==========================================================================
if (selectCategoria) {
    selectCategoria.addEventListener("change", (e) => {
        if (e.target.value === "trabajo") {
            contenedorAsignar.classList.remove("d-none");
            selectAsignar.required = true;
        } else {
            contenedorAsignar.classList.add("d-none");
            selectAsignar.required = false;
            selectAsignar.value = ""; 
        }
    });
}

// ==========================================================================
// 5. RENDERIZADO DE TAREAS Y SUBMIT
// ==========================================================================
function renderizarTareas() {
    listaTareasPersonales.innerHTML = "";
    if(listaTareasEstudio) listaTareasEstudio.innerHTML = ""; // Validar si existe
    listaTareasEquipo.innerHTML = "";
    listaMiDia.innerHTML = "";

    const tareasParaMostrar = obtenerTareasFiltradas();

tareasParaMostrar.forEach(tarea => {
        // --- 1. ESTILOS DINÁMICOS SEGÚN EL ESTADO ---
        // Si está completada: texto tachado y color plomo (text-secondary). Si no, texto blanco.
        const estiloTexto = tarea.estado === "Completada" ? "text-decoration-line-through text-secondary" : "text-white";
        
        // --- 2. LÓGICA DEL BOTÓN DE ESTADO ---
        let botonEstado = "";
        if (tarea.estado === "Pendiente") {
            botonEstado = `<button class="btn btn-outline-primary btn-sm" title="Pasar En progreso" onclick="cambiarEstado(${tarea.id})"><span class="bi bi-arrow-right"></span></button>`;
        } else if (tarea.estado === "En progreso") {
            botonEstado = `<button class="btn btn-outline-success btn-sm" title="Finalizar tarea" onclick="cambiarEstado(${tarea.id})"><span class="bi bi-check-lg"></span></button>`;
        }
        // Si la tarea está "Completada", el botónEstado queda vacío para que ya no se muestre

        // --- 3. PLANTILLA HTML DE LA TARJETA ---
        const tarjetaHTML = `
            <div class="col-12 mb-2">
                <div class="p-3 bg-dark border border-secondary rounded d-flex justify-content-between align-items-center">
                    
                    <div class="${estiloTexto}">
                        <h5 class="mb-1">${tarea.nombre}</h5>
                        <span class="badge bg-primary">${tarea.categoria}</span>
                        <span class="badge ${tarea.prioridad === 'alta' ? 'bg-danger' : tarea.prioridad === 'media' ? 'bg-warning text-dark' : 'bg-success'}">${tarea.prioridad}</span>
                        <span class="badge bg-info text-dark ms-2">${tarea.estado}</span>
                    </div>
                    
                    <div class="d-flex flex-column align-items-end gap-2">
                        <span class="text-secondary small">${tarea.fecha}</span>
                        
                        <div class="btn-group bg-white rounded">
                            ${botonEstado}
                            <button class="btn btn-outline-secondary btn-sm" title="Editar" onclick="abrirEditar(${tarea.id})"><span class="bi bi-pencil-fill"></span></button>
                            <button class="btn btn-outline-danger btn-sm" title="Eliminar" onclick="eliminarTarea(${tarea.id})"><span class="bi bi-trash-fill"></span></button>
                        </div>
                    </div>

                </div>
            </div>
        `;

        // --- 4. INYECCIÓN EN EL DOM ---
        if (tarea.categoria === "personal") {
            listaTareasPersonales.innerHTML += tarjetaHTML;
        } else if (tarea.categoria === "estudio" && listaTareasEstudio) {
            listaTareasEstudio.innerHTML += tarjetaHTML;
        } else if (tarea.categoria === "trabajo") {
            listaTareasEquipo.innerHTML += tarjetaHTML;
        }

        if (tarea.fecha === fechaFormatoInput) {
            const tarjetaMiDiaHTML = `
                <div class="p-2 bg-dark border border-primary rounded mb-2">
                    <h6 class="mb-1 ${estiloTexto} fw-bold">${tarea.nombre}</h6>
                    <small class="text-secondary">${tarea.categoria} - Prioridad: ${tarea.prioridad}</small>
                </div>
            `;
            listaMiDia.innerHTML += tarjetaMiDiaHTML;
        }
    });
}

function refrescarTodasLasVistas() {
    guardarEnStorage();
    renderizarTareas();
    renderizarCalendario();
    actualizarProgreso();
}



function abrirEditar(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
    
        // Llenamos el formulario con los datos actuales
        document.getElementById("nombre").value = tarea.nombre;
        document.getElementById("categoria").value = tarea.categoria;
        document.getElementById("categoria").disabled = true;
        document.getElementById("prioridad").value = tarea.prioridad;
        document.getElementById("fechaTarea").value = tarea.fecha;
        
       if (tarea.categoria === "trabajo") {
            document.getElementById("contenedor-asignar").classList.remove("d-none");
            document.getElementById("asignar").value = tarea.asignar;
        } else {
            document.getElementById("contenedor-asignar").classList.add("d-none");
        }
        
        // Cambiamos el título del modal y lo abrimos
        const modal = new bootstrap.Modal(document.getElementById('nuevaTareaModal'));
        modal.show();
    }
}




formTarea.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const categoria = document.getElementById("categoria").value;
    const asignar = document.getElementById("asignar").value;
    const prioridad = document.getElementById("prioridad").value;
    const fechaTarea = document.getElementById("fechaTarea").value;

    // Validaciones
    if (!nombre) {
      alert("Ingrese un nombre para la tarea.");
      return;
    }
    if (tareas.some(t => t.nombre.toLowerCase() === nombre.toLowerCase())) {
      alert("Ya existe una tarea con ese nombre.");
      return;
    }
    if (!categoria || !prioridad || !fechaTarea) {
    alert("Complete todos los campos.");
    return;
    }
        // --- MODO CREACIÓN NORMAL ---
        const nuevaTarea = {
            id: Date.now(),
            nombre: document.getElementById("nombre").value,
           categoria: document.getElementById("categoria").value,
            asignar: document.getElementById("asignar").value,
            prioridad: document.getElementById("prioridad").value,
            fecha: document.getElementById("fechaTarea").value,
            estado: "Pendiente" 
        };
        tareas.push(nuevaTarea);
    

    // Actualizamos, limpiamos y cerramos
    refrescarTodasLasVistas();
    //formTarea.reset();
    guardarEnStorage();

    // CERRAR MODAL
    const modal = bootstrap.Modal.getInstance(document.getElementById("nuevaTareaModal"));

    if (modal) {
        modal.hide();
    }

    // LIMPIAR FORM
    formTarea.reset();

     document.getElementById("categoria").disabled = false;
     // Limpiamos también el título por si venimos de editar
      
    
// Este bloque detecta cuando se abre el modal
/*const modalElement = document.getElementById('nuevaTareaModal');

modalElement.addEventListener('show.bs.modal', function () {
    // Si idTareaEditando es null, significa que estamos creando una nueva
    if (idTareaEditando === null) {
       
        // Limpiamos también el título por si venimos de editar
        document.querySelector("#nuevaTareaModal .modal-title").textContent = "NUEVA TAREA";
    }
});*/

    // Restaurar variables y títulos para la próxima vez que se presione "+"
    //idTareaEditando = null;
    //document.querySelector("#nuevaTareaModal .modal-title").textContent = "NUEVA TAREA";
    
    //const modal = bootstrap.Modal.getInstance(document.getElementById('nuevaTareaModal'));
   // modal.hide();
});

function cambiarEstado(id) {
    const tarea = tareas.find(t => t.id === id);
    if (tarea) {
        if (tarea.estado === "Pendiente") {
            tarea.estado = "En progreso";
        } else if (tarea.estado === "En progreso") {
            tarea.estado = "Completada";
        }
        refrescarTodasLasVistas();
    }
}

function eliminarTarea(id) {

    if (confirm("¿Estás seguro de eliminar esta tarea?")) {
        // Filtramos el arreglo para quedarnos con todas menos la que tiene este ID
        tareas = tareas.filter(t => t.id !== id);
        refrescarTodasLasVistas();
    }
}






// ==========================================================================
// 6. LÓGICA DEL CALENDARIO
// ==========================================================================
function renderizarCalendario() {
    calendarioGrid.innerHTML = "";
    diasSemanaContenedor.innerHTML = "";

    const nombresMeses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    const nombresDias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

    tituloMes.textContent = `${nombresMeses[mesActual]} ${anioActual}`;

    nombresDias.forEach(dia => {
        const divDia = document.createElement("div");
        divDia.textContent = dia;
        divDia.className = "col py-2";
        diasSemanaContenedor.appendChild(divDia);
    });

    calendarioGrid.style.display = "grid";
    calendarioGrid.style.gridTemplateColumns = "repeat(7, 1fr)";
    calendarioGrid.style.gap = "5px";

    const primerDiaMes = new Date(anioActual, mesActual, 1).getDay();
    const diasEnMes = new Date(anioActual, mesActual + 1, 0).getDate();

    for (let i = 0; i < primerDiaMes; i++) {
        const vacio = document.createElement("div");
        calendarioGrid.appendChild(vacio);
    }

    for (let dia = 1; dia <= diasEnMes; dia++) {
        const celdaDia = document.createElement("div");
        celdaDia.textContent = dia;
        celdaDia.className = "py-2 border rounded fw-bold";
        celdaDia.style.cursor = "pointer";

        const mesFormat = String(mesActual + 1).padStart(2, '0');
        const diaFormat = String(dia).padStart(2, '0');
        const fechaStr = `${anioActual}-${mesFormat}-${diaFormat}`;

        const tieneTareas = tareas.some(t => t.fecha === fechaStr);

        if (tieneTareas) {
            celdaDia.classList.add("bg-primary", "text-white", "border-primary");
        } else {
            celdaDia.classList.add("bg-light", "text-dark", "border-secondary");
        }

        calendarioGrid.appendChild(celdaDia);
    }
}

document.getElementById("prevMes").addEventListener("click", () => {
    mesActual--;
    if (mesActual < 0) { mesActual = 11; anioActual--; }
    renderizarCalendario();
});

document.getElementById("nextMes").addEventListener("click", () => {
    mesActual++;
    if (mesActual > 11) { mesActual = 0; anioActual++; }
    renderizarCalendario();
});

// ==========================================================================
// 7. LÓGICA DE PROGRESO (ESTADÍSTICAS)
// ==========================================================================
function actualizarProgreso() {
    const totalTareas = tareas.length;
    let pendientes = 0, enProceso = 0, completadas = 0;

    tareas.forEach(tarea => {
        if (tarea.estado === "Pendiente") pendientes++;
        if (tarea.estado === "En progreso") enProceso++;
        if (tarea.estado === "Completada") completadas++;
    });

    document.querySelector(".progresPendientes span").textContent = pendientes;
    document.querySelector(".progresEnProceso span").textContent = enProceso;
    document.querySelector(".progresCompletadas span").textContent = completadas;

    const porcPendientes = totalTareas === 0 ? 0 : (pendientes / totalTareas) * 100;
    const porcEnProceso = totalTareas === 0 ? 0 : (enProceso / totalTareas) * 100;
    const porcCompletadas = totalTareas === 0 ? 0 : (completadas / totalTareas) * 100;

    document.getElementById("barra-progreso-pendientes").innerHTML = `
        <div class="progress bg-dark" style="height: 10px;">
            <div class="progress-bar bg-danger" role="progressbar" style="width: ${porcPendientes}%"></div>
        </div>`;
        
    document.getElementById("barra-progreso-enProgreso").innerHTML = `
        <div class="progress bg-dark" style="height: 10px;">
            <div class="progress-bar bg-warning" role="progressbar" style="width: ${porcEnProceso}%"></div>
        </div>`;
        
    document.getElementById("barra-progreso-completadas").innerHTML = `
        <div class="progress bg-dark" style="height: 10px;">
            <div class="progress-bar bg-success" role="progressbar" style="width: ${porcCompletadas}%"></div>
        </div>`;
}

// ==========================================================================
// LÓGICA DE FILTROS Y BÚSQUEDA EN TIEMPO REAL
// ==========================================================================
const inputBuscador = document.getElementById("buscadorTareas");
const checkboxesCategoria = document.querySelectorAll("#filtros .categoria-item input");
const checkboxesEstado = document.querySelectorAll("#filtros .estado-item input");

function obtenerTareasFiltradas() {
    const textoBusqueda = inputBuscador.value.toLowerCase();

    // Extraemos qué categorías y estados están seleccionados
    const categoriasSeleccionadas = Array.from(checkboxesCategoria)
        .filter(cb => cb.checked)
        .map(cb => cb.value.toLowerCase()); // ej: ["trabajo", "estudio"]

    const estadosSeleccionados = Array.from(checkboxesEstado)
        .filter(cb => cb.checked)
        .map(cb => cb.value); // ej: ["Pendiente", "Completada"]

    // Filtramos el arreglo original
    return tareas.filter(tarea => {
        const coincideTexto = tarea.nombre.toLowerCase().includes(textoBusqueda);
        
        // Si no hay checkboxes de categoría marcados, asumimos que quiere ver todos
        const coincideCategoria = categoriasSeleccionadas.length === 0 || categoriasSeleccionadas.includes(tarea.categoria);
        
        // Si no hay checkboxes de estado marcados, asumimos que quiere ver todos
        const coincideEstado = estadosSeleccionados.length === 0 || estadosSeleccionados.includes(tarea.estado);

        return coincideTexto && coincideCategoria && coincideEstado;
    });
}

// Escuchadores de eventos: cada vez que se escribe o hace clic, se renderiza de nuevo
if (inputBuscador) {
    inputBuscador.addEventListener("input", renderizarTareas);
}
checkboxesCategoria.forEach(cb => cb.addEventListener("change", renderizarTareas));
checkboxesEstado.forEach(cb => cb.addEventListener("change", renderizarTareas));


// ==========================================================================
// 8. INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==========================================================================
renderizarTareas();
renderizarCalendario();
actualizarProgreso();