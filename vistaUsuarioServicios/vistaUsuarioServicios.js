document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-servicio-usuario");
    const clienteInput = document.getElementById("cliente");
    const tipoSelect = document.getElementById("tipo-servicio");
    const diasInput = document.getElementById("dias");
    const telefonoInput = document.getElementById("telefono");
    const lista = document.getElementById("lista-servicios-usuario");
    const modal = document.getElementById("modal-servicio");
    const modalTexto = document.getElementById("modal-serv-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-serv");

    cargarServicios();

    // Cierra el modal de reserva al hacer clic en Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Valida los datos del arriendo, guarda en localStorage y muestra el modal
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const cliente = clienteInput.value.trim();
        const servicio = tipoSelect.value;
        const dias = parseInt(diasInput.value, 10);
        const telefono = telefonoInput.value.trim();

        if (!cliente || !servicio || !diasInput.value || !telefono) {
            alert("Todos los campos son obligatorios.");
            return;
        }
        if (cliente.length < 3) {
            alert("Ingrese un nombre válido (mínimo 3 letras).");
            return;
        }
        if (isNaN(dias) || dias < 1 || dias > 30) {
            alert("El arriendo debe ser entre 1 y 30 días.");
            return;
        }
        if (telefono.length !== 9 || isNaN(telefono)) {
            alert("Ingrese un teléfono válido de 9 números.");
            return;
        }

        const servicios = JSON.parse(localStorage.getItem("servicios")) || [];
        servicios.push({ cliente, servicio, dias, telefono });
        localStorage.setItem("servicios", JSON.stringify(servicios));

        console.log("Herramienta reservada:", servicio);
        form.reset();
        cargarServicios();
        modalTexto.textContent = "Reservaste " + servicio + " por " + dias + " día(s) a nombre de " + cliente + ".";
        modal.style.display = "flex";
    });

    // Renderiza las reservas guardadas usando un bucle for
    function cargarServicios() {
        lista.innerHTML = "";
        const servicios = JSON.parse(localStorage.getItem("servicios")) || [];
        for (let i = 0; i < servicios.length; i++) {
            const s = servicios[i];
            const li = document.createElement("li");
            li.textContent = s.cliente + " - " + s.servicio + " (" + s.dias + " días) - Tel: " + s.telefono;
            lista.appendChild(li);
        }
    }
});
