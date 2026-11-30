document.addEventListener("DOMContentLoaded", () => {
    const userDisplay = document.getElementById("user-display");
    const fechaActual = document.getElementById("fecha-actual");
    const btnLogout = document.getElementById("btn-logout");

    // Muestra los datos del usuario activo y la fecha actual
    const usuarioActivo = JSON.parse(localStorage.getItem("usuario_activo"));
    if (usuarioActivo) {
        userDisplay.textContent = usuarioActivo.nombre + (usuarioActivo.rol ? " (" + usuarioActivo.rol + ")" : "");
    }
    fechaActual.textContent = new Date().toLocaleDateString("es-CL");

    // Calcula y muestra las métricas principales guardadas en localStorage
    const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
    const inventario = JSON.parse(localStorage.getItem("inventario_movimientos")) || [];
    const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
    const servicios = JSON.parse(localStorage.getItem("servicios")) || [];

    document.getElementById("total-productos").textContent = productos.length;
    document.getElementById("total-inventario").textContent = inventario.length;
    document.getElementById("total-despachos").textContent = despachos.length;
    document.getElementById("total-servicios").textContent = servicios.length;

    // Limpia la sesión activa y vuelve a login.html
    btnLogout.addEventListener("click", () => {
        localStorage.removeItem("usuario_activo");
        window.location.href = "login.html";
    });
});
