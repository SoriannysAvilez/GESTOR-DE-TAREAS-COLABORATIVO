// ==========================================================================
// 1. BASE DE DATOS MOCK 
// ==========================================================================
const usuarios = [
    { id: 1, usuario: "Jefe", cargo: "Jefe de Proyecto", password: "2468" },
    { id: 2, usuario: "Soriannys Avilez", cargo: "Programador A1", password: "12345" },
    { id: 3, usuario: "Javier Pisfil", cargo: "Programador A2", password: "abc123" }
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
const selectAsignar = document.getElementById("asignar");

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

let usuarioActual = null;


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

    usuarioActual = acceso;

    loginSection.style.display = "none";
    appSection.style.display = "flex";

    nombreUsuarioDOM.textContent = acceso.usuario;

    mensajeError.textContent = "";

    configurarPermisos();
    renderizarTareas();
    renderizarCalendario();
    actualizarProgreso()
    }
   else {

    mensajeError.textContent =
        "Usuario o contraseña incorrectos";
    }
}

;

function configurarPermisos() {

    const opcionTrabajo =
        document.querySelector(
            '#categoria option[value="trabajo"]'
        );

    if (usuarioActual.usuario === "Jefe") {

        opcionTrabajo.hidden = false;

    } else {

        opcionTrabajo.hidden = true;

        if (
            selectCategoria.value === "trabajo"
        ) {
            selectCategoria.value = "personal";
        }

        contenedorAsignar.classList.add(
            "d-none"
        );
    }
}

function cerrarSesion() {

    usuarioActual = null;

    appSection.style.display = "none";
    loginSection.style.display = "block";
    inputUsuario.value = "";
    inputPassword.value = "";
    mensajeError.textContent = "";
    nombreUsuarioDOM.textContent = "USUARIO";

    listaTareasPersonales.innerHTML = "";
    listaTareasEquipo.innerHTML = "";
    listaMiDia.innerHTML = "";
    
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
selectCategoria.addEventListener("change", (e) => {

    if (
        usuarioActual?.usuario === "Jefe" &&
        e.target.value === "trabajo"
    ) {

        contenedorAsignar.classList.remove(
            "d-none"
        );

        selectAsignar.required = true;

    } else {

        contenedorAsignar.classList.add(
            "d-none"
        );

        selectAsignar.required = false;

        selectAsignar.value = "";
    }
});

// ==========================================================================
// 5. RENDERIZADO DE TAREAS Y SUBMIT
// ==========================================================================

// ==========================================================================
// RENDERIZAR TAREAS
// ==========================================================================

function renderizarTareas() {

    if (!usuarioActual) return;

    listaTareasPersonales.innerHTML = "";
    listaTareasEquipo.innerHTML = "";
    listaMiDia.innerHTML = "";

    const tareasFiltradas = obtenerTareasFiltradas();

    const fechaHoy = new Date().toISOString().split("T")[0];

    tareasFiltradas.forEach(tarea => {

    // DATOS
        const esCompletada =
            tarea.estado === "Completada";

        let colorEstado = "";
        let iconoEstado = "";

        if (tarea.estado === "Pendiente") {
            colorEstado = "bg-rojo";
            iconoEstado = "bi-record-fill";
        }

        if (tarea.estado === "En progreso") {
            colorEstado = "bg-amarillo";
            iconoEstado = "bi-hourglass-split";
        }

        if (tarea.estado === "Completada") {
            colorEstado = "bg-verde";
            iconoEstado = "bi-check-circle-fill";
        }

        let colorPrioridad = "";
        let textoPrioridad = "";

        if (tarea.prioridad === "alta") {

            colorPrioridad = "bg-rojo";
            textoPrioridad = "Alta";
        }

        if (tarea.prioridad === "media") {

            colorPrioridad = "bg-amarillo";
            textoPrioridad = "Media";
        }

        if (tarea.prioridad === "baja") {

            colorPrioridad = "bg-verde";
            textoPrioridad = "Baja";
        }

        
    // USUARIO ASIGNADO
        let usuarioAsignado = usuarios.find(
            u => u.cargo === tarea.asignar
        );

        let nombreAsignado =
            usuarioAsignado?.usuario || "Sin asignar";

        let cargoAsignado =
            usuarioAsignado?.cargo || "";

        
    // ====================== CARD =============================


        let iconoCategoria = "";

            if (tarea.categoria === "personal") {

                iconoCategoria =
                    "bi-person-fill text-secondary";
            }

            if (tarea.categoria === "estudio") {

                iconoCategoria =
                    "bi-book-fill text-primary";
            }

            if (tarea.categoria === "trabajo") {

                iconoCategoria =
                    "bi-briefcase-fill text-marron";
            }


        const card = document.createElement("div");

        card.className = "col-12";

        const esJefe = usuarioActual?.usuario === "Jefe";

        const bloquearTrabajo =
            tarea.categoria === "trabajo" &&
                !esJefe;

        card.innerHTML = `

            <div class="card bg-dark text-white border-secondary shadow">

                <div class="card-body">

                    <div class="d-flex justify-content-between align-items-start">

                        <div>

                            <h5 class="fw-bold mb-2 ${esCompletada ? 'text-decoration-line-through opacity-75' : ''}">
                                ${tarea.nombre}
                            </h5>

                            <div class="d-flex gap-3 mb-2 align-items-center">

                                <div class="d-flex gap-1 align-items-center">

                                    <span class="text-secondary fs-6">
                                        Prioridad:
                                    </span>

                                    <span class="badge ${colorPrioridad}">
                                        ${textoPrioridad}
                                    </span>

                                </div>

                                <div class="d-flex gap-1 align-items-center">

                                    <span class="fs-6 text-secondary">
                                        Estado:
                                    </span>

                                    <span class="badge ${colorEstado}">
                                        ${tarea.estado}
                                    </span>

                                </div>

                            </div>

                           <div class="d-flex align-items-center gap-3 mb-1 text-capitalize">

                                <span class="d-flex align-items-center gap-1">
                                    <span class="bi bi-calendar-event text-info"></span>
                                    ${tarea.fecha}
                                </span>

                                <span class="d-flex align-items-center gap-1">
                                    <span class="bi ${iconoCategoria}"></span>
                                    ${tarea.categoria}
                                </span>

                            </div>

                            ${
                                tarea.categoria === "trabajo"
                                ? `
                                    <div class="d-flex align-items-center gap-2 mb-1">

                                        <span class="bi bi-person-badge-fill text-violeta"></span>

                                        <span>
                                            ${nombreAsignado}
                                            <small class="text-secondary">- ${cargoAsignado}</small>
                                        </span>

                                    </div>
                                `
                                : ""
                            }

                        </div>

                        <div class="d-flex flex-column gap-2">

                            <button
                                class="btn btn-sm btn-warning"
                                onclick="abrirEditar(${tarea.id})"
                                ${
                                    esCompletada || bloquearTrabajo
                                        ? "disabled"
                                        : ""
                                }
                            >
                                <span class="bi bi-pencil-fill"></span>
                            </button>

                            <button
                                class="btn btn-sm btn-primary"
                                onclick="cambiarEstado(${tarea.id})"
                            >
                                <span class="bi ${iconoEstado}"></span>
                            </button>

                           <button
                                class="btn btn-sm bg-rojo"
                                onclick="eliminarTarea(${tarea.id})"
                                ${
                                    esCompletada || bloquearTrabajo
                                        ? "disabled"
                                        : ""
                                }
                            >
                                <span class="bi bi-trash-fill text-white"></span>
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        `;

    //=========== TAREAS PERSONALES===============
        if (
            (tarea.categoria === "personal" ||
            tarea.categoria === "estudio") &&
            tarea.creador === usuarioActual.usuario
        ) {

            listaTareasPersonales.appendChild(card);
        }

    //============= TAREAS DE EQUIPO==============

        if (tarea.categoria === "trabajo") {

            listaTareasEquipo.appendChild(card);
        }

        
    //============= MI DIA=========================
       

    if (tarea.fecha === fechaHoy &&
    (
        (
            tarea.categoria !== "trabajo" &&
            tarea.creador === usuarioActual.usuario
        )
        ||
        (
            tarea.categoria === "trabajo" &&
            tarea.asignar === usuarioActual.cargo
        )
    )
    ) {

    let badgeCategoria = "";

   
    // CATEGORIA

    if (tarea.categoria === "personal") {

        badgeCategoria = `
            <span class="badge bg-secondary">
                Personal
            </span>
        `;
    }

    if (tarea.categoria === "estudio") {

        badgeCategoria = `
            <span class="badge bg-primary">
                Estudio
            </span>
        `;
    }

    if (tarea.categoria === "trabajo") {

        badgeCategoria = `
            <span class="badge bg-marron">
                Trabajo
            </span>
        `;
    }

    const itemDia = document.createElement("div");

    itemDia.className =
        "bg-dark rounded p-3 border border-secondary shadow-sm";

    itemDia.innerHTML = `

        <div class="d-flex justify-content-between align-items-start">

            <div>

                <h5 class="mb-2 fs-6 ${esCompletada ? 'text-decoration-line-through opacity-75' : ''}">
                    ${tarea.nombre}
                </h5>

                <div class="d-flex gap-2 mb-2">

                    ${badgeCategoria}

                    <span class="badge ${colorEstado}">
                        ${tarea.estado}
                    </span>

                </div>

                ${
                    tarea.categoria === "trabajo"
                    ?
                    `
                    <small class="text-light">
                        <span class="bi bi-person-fill text-violeta"></span>
                        ${nombreAsignado}
                    </small>
                    `
                    :
                    ""
                }

            </div>

            <span class="badge ${colorEstado}">
                ${tarea.prioridad}
            </span>

        </div>

    `;

    listaMiDia.appendChild(itemDia);
    }

    });

}


// ==========================================================================
// 5.1 ACCIONES DE TAREAS (Cambiar Estado, Eliminar, Editar)
// ==========================================================================

// Helper para actualizar todas las vistas de un solo golpe
function refrescarTodasLasVistas() {
    guardarEnStorage();
    renderizarTareas();
    renderizarCalendario();
    actualizarProgreso();
}

function cambiarEstado(id) {

     const tarea = tareas.find(t => t.id === id);

    if (!tarea) return;

    const esJefe =
        usuarioActual.usuario === "Jefe";

    // SOLO EL JEFE O EL USUARIO ASIGNADO

    if (
        tarea.categoria === "trabajo" &&
        !esJefe
    ) {

        if (
            tarea.asignar !== usuarioActual.cargo
        ) {

            alert(
                "Solo puedes actualizar tareas asignadas a ti."
            );

            return;
        }
    }
    // NO MODIFICAR COMPLETADAS

    if (tarea.estado === "Completada") {

        return;
    }

    if (tarea.estado === "Pendiente") {

        tarea.estado = "En progreso";

    } else if (tarea.estado === "En progreso") {

        tarea.estado = "Completada";
    }

    refrescarTodasLasVistas();
}

function eliminarTarea(id) {

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) return;

    if (
        tarea.categoria === "trabajo" &&
        usuarioActual.usuario !== "Jefe"
    ) {

        alert(
            "Solo el jefe puede eliminar tareas de trabajo."
        );

        return;
    }


    if (tarea.estado === "Completada") {

        alert("Las tareas completadas no se pueden eliminar");

        return;
    }

    const confirmar = confirm(
        "¿Deseas eliminar esta tarea?"
    );

    if (confirmar) {

        tareas = tareas.filter(t => t.id !== id);

        refrescarTodasLasVistas();
    }
}

let idTareaEditando = null; // Variable global para saber si estamos creando o editando

function abrirEditar(id) {

      const tarea = tareas.find(
        t => t.id === id
    );

    if (!tarea) return;

    if (
        tarea.categoria === "trabajo" &&
        usuarioActual.usuario !== "Jefe"
    ) {

        alert(
            "Solo el jefe puede editar tareas de trabajo."
        );

        return;
    }


    // NO EDITAR COMPLETADAS
    if (tarea.estado === "Completada") {

        alert(
            "Las tareas completadas no se pueden editar."
        );

        return;
    }

    // GUARDAR ID
    idTareaEditando = id;

    // LLENAR FORMULARIO

    document.getElementById("nombre").value =
        tarea.nombre;

    document.getElementById("categoria").value =
        tarea.categoria;
    

    document.getElementById("prioridad").value =
        tarea.prioridad;

    document.getElementById("fechaTarea").value =
        tarea.fecha;

    document.getElementById("asignar").value =
        tarea.asignar || "";
    
    document.getElementById("categoria").disabled = true;

    // MOSTRAR ASIGNAR SI ES TRABAJO

    if (tarea.categoria === "trabajo") {

        contenedorAsignar.classList.remove(
            "d-none"
        );

    } else {

        contenedorAsignar.classList.add(
            "d-none"
        );
    }
   
    // CAMBIAR TITULO
    document.querySelector(
        "#nuevaTareaModal .modal-title"
    ).textContent = "EDITAR TAREA";

    // ABRIR MODAL
    const modal = new bootstrap.Modal(
        document.getElementById("nuevaTareaModal")
    );

    modal.show();
}


formTarea.addEventListener("submit", function (e) {

    e.preventDefault();

    // =========================================
    // DATOS FORMULARIO
    // =========================================

    const nombre =
        document.getElementById("nombre").value;

    const categoria =
        document.getElementById("categoria").value;

    let asignar = "";
        if (usuarioActual.usuario === "Jefe") {

        asignar = document.getElementById("asignar").value;
    } else {
    // LOS DEMÁS SE AUTOASIGNAR
    asignar = usuarioActual.cargo;
}

    const prioridad =
        document.getElementById("prioridad").value;

    const fecha =
        document.getElementById("fechaTarea").value;

    
        if (
            usuarioActual.usuario !== "Jefe" &&
            categoria === "trabajo"
        ) {

            alert(
                "Solo el jefe puede registrar tareas de trabajo."
            );

            return;
        }

    // =========================================
    // EDITAR
    // =========================================

    if (idTareaEditando !== null) {

        const tarea = tareas.find(
            t => t.id === idTareaEditando
        );

        if (tarea) {

            tarea.nombre = nombre;
            tarea.prioridad = prioridad;
            tarea.fecha = fecha;

            // SOLO SI QUIERES TAMBIÉN
            // EDITAR CATEGORIA Y ASIGNADO

            if (tarea.categoria === "trabajo") {
                tarea.asignar = asignar;
            }
        }

    } else {

    
        // CREAR NUEVA

        const nuevaTarea = {

            id: Date.now(),
            nombre: nombre,
            categoria: categoria,
            asignar: asignar,
            creador: usuarioActual.usuario,
            prioridad: prioridad,
            fecha: fecha,
            estado: "Pendiente"
    };
    
        tareas.push(nuevaTarea);
    }

    guardarEnStorage();
    refrescarTodasLasVistas();

    formTarea.reset();

    document.getElementById("categoria").disabled = false;

    contenedorAsignar.classList.add(
        "d-none"
    );

    
    // RESETEAR MODO

    idTareaEditando = null;

    document.querySelector(
        "#nuevaTareaModal .modal-title"
    ).textContent = "NUEVA TAREA";

    // CERRAR MODAL
    const modal = bootstrap.Modal.getInstance(
        document.getElementById("nuevaTareaModal")
    );

    modal.hide();
});

// ==========================================================================
// 6. LÓGICA DEL CALENDARIO
// ==========================================================================
function renderizarCalendario() {
    calendarioGrid.innerHTML = "";
    diasSemanaContenedor.innerHTML = "";

    const nombresMeses = ["ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO", "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"];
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
            celdaDia.style.background = "#e07d7d";
            celdaDia.style.color = "#000";
            celdaDia.style.border = "1px solid #e94094";
        } else {
            celdaDia.style.background = "#82e79a";
            celdaDia.style.color = "#000";
            celdaDia.style.border = "1px solid #68f368";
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

    if (!usuarioActual) return;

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
    <div class="progress bg-dark" style="height: 20px;">
        <div class="progress-bar bg-danger d-flex align-items-center justify-content-center fw-bold texto"
            role="progressbar"
            style="width: ${porcPendientes}%">
            ${Math.round(porcPendientes)}%
        </div>
    </div>`;
        
    document.getElementById("barra-progreso-enProgreso").innerHTML = `
    <div class="progress bg-dark" style="height: 20px;">
        <div class="progress-bar bg-warning d-flex align-items-center justify-content-center fw-bold texto"
            role="progressbar"
            style="width: ${porcEnProceso}%">
            ${Math.round(porcEnProceso)}%
        </div>
    </div>`;
        
    document.getElementById("barra-progreso-completadas").innerHTML = `
    <div class="progress bg-dark" style="height: 20px;">
        <div class="progress-bar bg-success d-flex align-items-center justify-content-center fw-bold texto"
            role="progressbar"
            style="width: ${porcCompletadas}%">
            ${Math.round(porcCompletadas)}%
        </div>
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

