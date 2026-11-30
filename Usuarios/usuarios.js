document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-usuario");
    const nombreInput = document.getElementById("nombre-usuario");
    const correoInput = document.getElementById("correo-usuario");
    const rolSelect = document.getElementById("rol-usuario");
    const tablaBody = document.querySelector("#tabla-usuarios tbody");

    renderizarUsuarios();

    // Valida nombre, correo y rol antes de agregar el usuario a localStorage
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = nombreInput.value.trim();
        const email = correoInput.value.trim();
        const rol = rolSelect.value;

        if (!nombre || !email || !rol) {
            alert("Complete todos los campos del usuario.");
            return;
        }
        if (nombre.length < 3) {
            alert("El nombre debe tener al menos 3 caracteres.");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("Ingrese un correo electrónico válido.");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("lista_usuarios_sistema")) || [];
        usuarios.push({ nombre, email, rol });
        localStorage.setItem("lista_usuarios_sistema", JSON.stringify(usuarios));

        console.log("Usuario creado:", nombre);
        form.reset();
        renderizarUsuarios();
    });

    // Renderiza la tabla de usuarios usando un bucle for
    function renderizarUsuarios() {
        tablaBody.innerHTML = "";
        const usuarios = JSON.parse(localStorage.getItem("lista_usuarios_sistema")) || [];

        for (let i = 0; i < usuarios.length; i++) {
            const u = usuarios[i];
            const tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + u.nombre + "</td>" +
                "<td>" + u.email + "</td>" +
                "<td>" + u.rol + "</td>";
            tablaBody.appendChild(tr);
        }
    }
});
