document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-despacho-usuario");
    const numOrdenInput = document.getElementById("num-orden");
    const direccionInput = document.getElementById("direccion");
    const comunaSelect = document.getElementById("comuna");
    const rangoFechaSelect = document.getElementById("rango-fecha-despacho");
    const tablaBody = document.querySelector("#tabla-despachos-usuario tbody");
    const modal = document.getElementById("modal-despacho");
    const modalTexto = document.getElementById("modal-desp-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-desp");

    const fechaHoy = new Date().toLocaleDateString("es-CL");

    cargarDespachos();

    // Cierra el modal de despacho al hacer clic en Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Valida la solicitud, guarda en localStorage y muestra el modal de confirmación
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const numOrden = numOrdenInput.value.trim();
        const direccion = direccionInput.value.trim();
        const comuna = comunaSelect.value;
        const rangoFecha = rangoFechaSelect.value;

        if (!numOrden || !direccion || !comuna || !rangoFecha) {
            alert("Complete todos los campos.");
            return;
        }
        if (numOrden.length < 4) {
            alert("El código de pedido debe tener mínimo 4 caracteres.");
            return;
        }
        if (rangoFecha.includes("pasada")) {
            alert("La fecha elegida ya pasó. Hoy es " + fechaHoy + ".");
            return;
        }

        const fechaRegistro = rangoFecha + " (" + fechaHoy + ")";
        const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
        despachos.push({ numOrden, direccion, comuna, fecha: fechaRegistro });
        localStorage.setItem("despachos", JSON.stringify(despachos));

        console.log("Solicitud de despacho enviada:", numOrden);
        form.reset();
        cargarDespachos();
        modalTexto.textContent = "Tu pedido " + numOrden + " llegará en " + fechaRegistro + " a " + comuna + ".";
        modal.style.display = "flex";
    });

    // Actualiza la tabla de despachos usando un bucle for
    function cargarDespachos() {
        tablaBody.innerHTML = "";
        const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
        for (let i = 0; i < despachos.length; i++) {
            const d = despachos[i];
            const tr = document.createElement("tr");
            tr.innerHTML = "<td>" + d.numOrden + "</td>" +
                "<td>" + d.direccion + "</td>" +
                "<td>" + d.comuna + "</td>" +
                "<td>" + d.fecha + "</td>";
            tablaBody.appendChild(tr);
        }
    }
});
