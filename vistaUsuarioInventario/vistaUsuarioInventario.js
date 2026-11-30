document.addEventListener("DOMContentLoaded", () => {
    const formBuscar = document.getElementById("form-buscar-codigo");
    const buscarCodigoInput = document.getElementById("buscar-codigo");
    const lista = document.getElementById("lista-inventario-usuario");
    const modal = document.getElementById("modal-inventario");
    const modalDetalle = document.getElementById("modal-inv-detalle");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-inv");

    // Carga la lista general de movimientos de inventario al iniciar la vista
    const registros = JSON.parse(localStorage.getItem("inventario_movimientos")) || [];

    if (registros.length === 0) {
        lista.innerHTML = "<li>No hay movimientos de inventario registrados aún.</li>";
    } else {
        for (let i = 0; i < registros.length; i++) {
            const m = registros[i];
            const li = document.createElement("li");
            li.textContent = "[" + m.fecha + "] Artículo: " + m.codigo + " | Ubicación: " + m.bodega + " | Cantidad: " + m.cantidad + " un.";
            lista.appendChild(li);
        }
    }

    // Cierra el modal de inventario al hacer clic en Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Busca el código ingresado con for/if y abre el modal si existe coincidencia
    formBuscar.addEventListener("submit", (e) => {
        e.preventDefault();

        const codigoBuscado = buscarCodigoInput.value.trim();

        if (!codigoBuscado) {
            alert("Ingrese un código de artículo para buscar.");
            return;
        }

        const movimientosActuales = JSON.parse(localStorage.getItem("inventario_movimientos")) || [];
        let encontrado = null;

        for (let i = 0; i < movimientosActuales.length; i++) {
            if (movimientosActuales[i].codigo.toLowerCase() === codigoBuscado.toLowerCase()) {
                encontrado = movimientosActuales[i];
                break;
            }
        }

        if (!encontrado) {
            alert("No se encontró ningún artículo con el código '" + codigoBuscado + "'.");
            return;
        }

        console.log("Artículo encontrado:", encontrado);
        modalDetalle.innerHTML =
            "<strong>Código:</strong> " + encontrado.codigo + "<br>" +
            "<strong>Bodega:</strong> " + encontrado.bodega + "<br>" +
            "<strong>Cantidad:</strong> " + encontrado.cantidad + " un.<br>" +
            "<strong>Responsable:</strong> " + encontrado.responsable + "<br>" +
            "<strong>Fecha:</strong> " + encontrado.fecha;
        modal.style.display = "flex";
    });
});
