document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-registro");
    const nombreInput = document.getElementById("nombre");
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");
    const confirmPassInput = document.getElementById("confirm-password");

    // Valida el formulario de registro y guarda el nuevo usuario
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = nombreInput.value.trim();
        const email = emailInput.value.trim();
        const password = passInput.value.trim();
        const confirmPass = confirmPassInput.value.trim();

        if (!nombre || !email || !password || !confirmPass) {
            alert("Todos los campos son obligatorios.");
            return;
        }
        if (nombre.length < 3) {
            alert("El nombre debe tener al menos 3 caracteres.");
            return;
        }
        if (password.length < 6) {
            alert("La contraseña debe tener un mínimo de 6 caracteres.");
            return;
        }
        if (password !== confirmPass) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios_registrados")) || [];
        usuarios.push({ nombre, email, password });
        localStorage.setItem("usuarios_registrados", JSON.stringify(usuarios));

        // También registra al usuario en la lista general del sistema si no existe
        const listaSistema = JSON.parse(localStorage.getItem("lista_usuarios_sistema")) || [];
        listaSistema.push({ nombre, email, rol: "usuario" });
        localStorage.setItem("lista_usuarios_sistema", JSON.stringify(listaSistema));

        console.log("Usuario registrado:", nombre);
        form.reset();
        alert("¡Registro Exitoso! Usuario " + nombre + " registrado.");
        window.location.href = "login.html";
    });
});