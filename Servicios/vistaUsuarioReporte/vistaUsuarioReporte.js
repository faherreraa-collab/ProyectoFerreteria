document.addEventListener("DOMContentLoaded", () => {
    const fechaHoy = new Date().toLocaleDateString("es-CL");
    document.getElementById("fecha-resumen").textContent = "Fecha de consulta: " + fechaHoy;

    const btnGenerarResumen = document.getElementById("btn-generar-resumen");
    const modal = document.getElementById("modal-reporte-usuario");
    const modalTexto = document.getElementById("modal-rep-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-rep");

    // Carga los totales actuales en las tarjetas del resumen
    const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
    const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
    const servicios = JSON.parse(localStorage.getItem("servicios")) || [];

    document.getElementById("usr-rep-prod").textContent = productos.length;
    document.getElementById("usr-rep-desp").textContent = despachos.length;
    document.getElementById("usr-rep-serv").textContent = servicios.length;

    // Cierra el modal de resumen al hacer clic en Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Verifica que exista al menos un registro y un clic real del usuario antes de mostrar el modal
    btnGenerarResumen.addEventListener("click", (e) => {
        if (!e.isTrusted) {
            alert("Debe hacer clic en 'Generar Resumen'.");
            return;
        }

        const prodActuales = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
        const despActuales = JSON.parse(localStorage.getItem("despachos")) || [];
        const servActuales = JSON.parse(localStorage.getItem("servicios")) || [];

        document.getElementById("usr-rep-prod").textContent = prodActuales.length;
        document.getElementById("usr-rep-desp").textContent = despActuales.length;
        document.getElementById("usr-rep-serv").textContent = servActuales.length;

        const totalRegistros = prodActuales.length + despActuales.length + servActuales.length;
        if (totalRegistros === 0) {
            alert("No hay datos registrados en el sistema para generar el resumen.");
            return;
        }

        console.log("Resumen generado con total de registros:", totalRegistros);
        modalTexto.textContent = "Reporte generado con éxito (" + totalRegistros + " registro(s) consultados el " + fechaHoy + ").";
        modal.style.display = "flex";
    });
});
