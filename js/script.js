  const usuarios = [

        {id: 1, usuario: "Soriannys Avilez", cargo: "Jefe de Proyectos", password: "12345"},

        {id: 2, usuario: "Javier Pisfil", cargo: "Programador B1", password: "abc123"},

        {id: 3, usuario: "Victor Herrera", cargo: "Programador B2", password: "clave789"},

        {id: 3, usuario: "Edmer Aguirre", cargo: "Programador B3", password: "clave123"}

    ];


///////////////// INICIO Y CIERRE DE SESION //////////////////

function iniciarSesion(){

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    const acceso = usuarios.find(user =>
        user.usuario === usuario &&
        user.password === password
    );


    if(acceso){

        // ocultar login
        document.getElementById("login").style.display = "none";

        // mostrar app
        document.getElementById("app").style.display = "block";

        // mostrar nombre usuario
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






