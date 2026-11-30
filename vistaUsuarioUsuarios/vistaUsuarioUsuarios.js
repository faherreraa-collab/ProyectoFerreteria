document.addEventListener("DOMContentLoaded", () => {
    const perfilNombre = document.getElementById("perfil-nombre");
    const perfilEmail = document.getElementById("perfil-email");
    const perfilTelefono = document.getElementById("perfil-telefono");
    const formTelefono = document.getElementById("form-actualizar-telefono");
    const nuevoTelefonoInput = document.getElementById("nuevo-telefono");
    const modal = document.getElementById("modal-perfil-usuario");
    const modalTexto = document.getElementById("modal-perf-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-perf");

    // Carga los datos de la sesión activa y su teléfono si ya fue guardado
    const activo = JSON.parse(localStorage.getItem("usuario_activo"));
    if (activo) {
        perfilNombre.textContent = activo.nombre;
        perfilEmail.textContent = activo.email;
        if (activo.telefono) {
            perfilTelefono.textContent = activo.telefono;
        }
    }

    // Cierra el modal de perfil al hacer clic en Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Valida el teléfono de 9 dígitos, lo guarda en localStorage y muestra el modal
    formTelefono.addEventListener("submit", (e) => {
        e.preventDefault();

        const telefono = nuevoTelefonoInput.value.trim();

        if (!telefono) {
            alert("Ingrese un número de teléfono.");
            return;
        }
        if (telefono.length !== 9 || isNaN(telefono)) {
            alert("El teléfono debe tener exactamente 9 dígitos numéricos.");
            return;
        }

        const usuarioActual = JSON.parse(localStorage.getItem("usuario_activo")) || {
            nombre: perfilNombre.textContent,
            email: perfilEmail.textContent
        };
        usuarioActual.telefono = telefono;
        localStorage.setItem("usuario_activo", JSON.stringify(usuarioActual));
        perfilTelefono.textContent = telefono;
        nuevoTelefonoInput.value = "";

        console.log("Teléfono actualizado:", telefono);
        modalTexto.textContent = "Teléfono actualizado correctamente a " + telefono + ".";
        modal.style.display = "flex";
    });

    // Carga la tabla del personal registrado usando un bucle for
    const tablaBody = document.querySelector("#tabla-equipo-usuario tbody");
    const usuarios = JSON.parse(localStorage.getItem("lista_usuarios_sistema")) || [];

    for (let i = 0; i < usuarios.length; i++) {
        const u = usuarios[i];
        const tr = document.createElement("tr");
        tr.innerHTML = "<td>" + u.nombre + "</td><td>" + u.rol + "</td>";
        tablaBody.appendChild(tr);
    }
});
