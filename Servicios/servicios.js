document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-servicio");
    const clienteInput = document.getElementById("cliente");
    const tipoSelect = document.getElementById("tipo-servicio");
    const diasInput = document.getElementById("dias");
    const telefonoInput = document.getElementById("telefono");
    const tablaBody = document.querySelector("#tabla-servicios tbody");

    renderizarServicios();

    // Valida nombre, rango de días y teléfono de 9 dígitos antes de guardar
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const cliente = clienteInput.value.trim();
        const servicio = tipoSelect.value;
        const dias = parseInt(diasInput.value, 10);
        const telefono = telefonoInput.value.trim();

        if (!cliente || !servicio || isNaN(dias) || !telefono) {
            alert("Todos los campos son obligatorios.");
            return;
        }
        if (cliente.length < 3) {
            alert("El nombre del cliente debe tener al menos 3 caracteres.");
            return;
        }
        if (dias < 1 || dias > 30) {
            alert("Los días de arriendo deben estar entre 1 y 30.");
            return;
        }
        if (telefono.length !== 9 || isNaN(telefono)) {
            alert("Ingrese un teléfono válido de 9 dígitos numéricos.");
            return;
        }

        const servicios = JSON.parse(localStorage.getItem("servicios")) || [];
        servicios.push({ cliente, servicio, dias, telefono });
        localStorage.setItem("servicios", JSON.stringify(servicios));

        console.log("Arriendo registrado:", servicio);
        form.reset();
        renderizarServicios();
    });

    // Carga los arriendos en la tabla usando un bucle for
    function renderizarServicios() {
        tablaBody.innerHTML = "";
        const servicios = JSON.parse(localStorage.getItem("servicios")) || [];

        for (let i = 0; i < servicios.length; i++) {
            const s = servicios[i];
            const tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + s.cliente + "</td>" +
                "<td>" + s.servicio + "</td>" +
                "<td>" + s.dias + "</td>" +
                "<td>" + s.telefono + "</td>";
            tablaBody.appendChild(tr);
        }
    }
});
