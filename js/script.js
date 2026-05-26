  const usuarios = [

        {id: 1, usuario: "Admin", cargo: "Jefe de Proyecto", password: "2468"},
        
        {id: 2, usuario: "Soriannys Avilez", cargo: "Programador A1", password: "12345"},

        {id: 2, usuario: "Javier Pisfil", cargo: "Programador A2", password: "abc123"},

        {id: 3, usuario: "Victor Herrera", cargo: "Programador A3", password: "clave789"},

        {id: 3, usuario: "Edmer Aguirre", cargo: "Programador A4", password: "clave123"}

    ];


const loginSection = document.getElementById("login");
const appSection = document.getElementById("app");

const mensajeError = document.getElementById("mensajeError");
const nombreUsuarioDOM = document.getElementById("nombreUsuario");



///////////////// INICIO Y CIERRE DE SESION //////////////////

function iniciarSesion(){

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    const acceso = usuarios.find(user =>
        user.usuario === usuario &&
        user.password === password
    );

    if(acceso){

    
        document.getElementById("login").style.display = "none";

        document.getElementById("app").style.display = "flex";

        document.getElementById("nombreUsuario").textContent =
         acceso.usuario;

    }else{

        document.getElementById("mensajeError").textContent =
        "Usuario o contraseña incorrectos";

    }

}

function cerrarSesion(){

    document.getElementById("app").style.display = "none";
   
    document.getElementById("login").style.display = "block";
  
    document.getElementById("usuario").value = "";
    document.getElementById("password").value = "";

    document.getElementById("mensajeError").textContent = "";

    document.getElementById("nombreUsuario").textContent =
    "Login";

}

///////////////////////MARCAR MENU ACTIVO/////////////////////////////

const enlaces = document.querySelectorAll(".nav-seccion");

  // CLICK EN MENU
  enlaces.forEach(enlace => {

      enlace.addEventListener("click", function(){

          enlaces.forEach(a => {
              a.classList.remove("activo");
          });

          this.classList.add("activo");

      });

  });

////// OCULTAR O MOSTRAR OPCION DE ASIGNAR EN NUEVA

    const selectCategoria = document.getElementById("categoria");
    const contenedorAsignar = document.getElementById("contenedor-asignar");
    const selectAsignar = document.getElementById("asignar");

   
  if (selectCategoria) {
    selectCategoria.addEventListener("change", (e) => {
        // En lógica de negocio, solo se asigna a terceros si es trabajo de equipo
        if (e.target.value === "trabajo") {
            contenedorAsignar.classList.remove("d-none");
            selectAsignar.required = true;
        } else {
            contenedorAsignar.classList.add("d-none");
            selectAsignar.required = false;
            selectAsignar.value = ""; // Resetear valor
        }
    });
}

 let tareas = [];
const formTarea = document.getElementById("formTarea");
const listaTareasPersonales = document.getElementById("listaTareasPersonales");
const listaTareasEquipo = document.getElementById("listaTareasEquipo");
const listaMiDia = document.getElementById("listaMiDia");
const fechaHoyDom = document.getElementById("fechaHoy");

const hoy= new Date();
const fechaFormatoInput = hoy.toISOString().split("T")[0];
fechaHoyDom.textContent = hoy.toLocaleDateString('es-Es', { weekday: 'long', day: 'numeric', month: 'long' });

function renderizarTareas(){
    listaTareasPersonales.innerHTML = "";
    listaTareasEquipo.innerHTML = "";
    listaMiDia.innerHTML = "";

    tareas.forEach(tarea => {
        const tarjetaHTML = `
            <div class="col-12 mb-2">
                <div class="p-3 bg-dark border border-secondary rounded d-flex justify-content-between align-items-center">
                    <div>
                        <h5 class="mb-1 text-white">${tarea.nombre}</h5>
                        <span class="badge bg-primary">${tarea.categoria}</span>
                        <span class="badge ${tarea.prioridad === 'alta' ? 'bg-danger' : tarea.prioridad === 'media' ? 'bg-warning text-dark' : 'bg-success'}">${tarea.prioridad}</span>
                    </div>
                    <span class="text-secondary small">${tarea.fecha}</span>
                </div>
            </div>
        `;

        if (tarea.categoria === "personal") {
            listaTareasPersonales.innerHTML += tarjetaHTML;
        } else if (tarea.categoria === "trabajo") {
            listaTareasEquipo.innerHTML += tarjetaHTML;
        }

        if (tarea.fecha === fechaFormatoInput) {
            const tarjetaMiDiaHTML = `
                <div class="p-2 bg-dark border borde-midia rounded mb-2">
                    <h6 class="mb-1 text-white fw-bold">${tarea.nombre}</h6>
                    <small class="text-secondary">${tarea.categoria} - Prioridad: ${tarea.prioridad}</small>
                </div>
            `;
            listaMiDia.innerHTML += tarjetaMiDiaHTML;
        }
    });
}

formTarea.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const nombre = document.getElementById("nombre").value;
    const categoria = document.getElementById("categoria").value;
    const asignar = document.getElementById("asignar").value;
    const prioridad = document.getElementById("prioridad").value;
    const fecha = document.getElementById("fechaTarea").value;

    const nuevaTarea = {
        id: Date.now(),
        nombre: nombre,
        categoria: categoria,
        asignar: asignar,
        prioridad: prioridad,
        fecha: fecha,
        estado: "Pendiente"
    };

    tareas.push(nuevaTarea);
    renderizarTareas();
    formTarea.reset();

    const modal = bootstrap.Modal.getInstance(document.getElementById('nuevaTareaModal'));
    modal.hide();
});