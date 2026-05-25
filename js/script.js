const usuarios = [

        {id: 1, usuario: "Admin", cargo: "Jefe de Proyecto", password: "2468"},
        
        {id: 2, usuario: "Soriannys Avilez", cargo: "Programador A1", password: "12345"},

        {id: 2, usuario: "Javier Pisfil", cargo: "Programador A2", password: "abc123"},

        {id: 3, usuario: "Victor Herrera", cargo: "Programador A3", password: "clave789"},

        {id: 3, usuario: "Edmer Aguirre", cargo: "Programador A4", password: "clave123"}

];


let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardarTareas(){

    localStorage.setItem(
        "tareas",
        JSON.stringify(tareas)
    );

}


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

//////// OCULTAR O MOSTRAR OPCION DE ASIGNAR EN NUEVA TAREA /////////////

    const selectCategoria = document.getElementById("categoria");
    const contenedorAsignar = document.getElementById("contenedor-asignar");
    const selectAsignar = document.getElementById("asignar");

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

