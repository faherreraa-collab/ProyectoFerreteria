document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-login");
    const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");

    // Inicializa datos base de ejemplo en localStorage si aún no existen
    inicializarDatosBase();

    // Valida credenciales y guarda la sesión activa si son correctas
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passInput.value.trim();

        if (!email || !password) {
            alert("Ingrese correo y contraseña.");
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            alert("El correo electrónico no es válido.");
            return;
        }
        if (password.length < 4) {
            alert("La contraseña debe tener al menos 4 caracteres.");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios_registrados")) || [];
        const esAdmin = (email === "admin@ferre.cl" && password === "admin123");
        let usuarioEncontrado = null;

        for (let i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email === email && usuarios[i].password === password) {
                usuarioEncontrado = usuarios[i];
                break;
            }
        }

        if (!esAdmin && !usuarioEncontrado) {
            alert("Credenciales incorrectas o usuario no registrado.");
            return;
        }

        const nombreUsuario = esAdmin ? "Administrador" : usuarioEncontrado.nombre;
        const rolUsuario = esAdmin ? "admin" : "usuario";
        localStorage.setItem("usuario_activo", JSON.stringify({
            email: email,
            nombre: nombreUsuario,
            rol: rolUsuario
        }));
        console.log("Sesión iniciada:", nombreUsuario);
        alert("¡Bienvenido/a! Sesión iniciada como " + nombreUsuario + ".");
        window.location.href = "dashboard.html";
    });

    // Carga registros iniciales en localStorage en la primera visita
    function inicializarDatosBase() {
        if (!localStorage.getItem("catalogo_productos")) {
            const productosIniciales = [
                { codigo: "HER-01", nombre: "Martillo Carpintero 16oz", categoria: "Herramientas Manuales", precio: 8990, stock: 25 },
                { codigo: "MAT-01", nombre: "Saco Cemento Especial 25kg", categoria: "Materiales de Construcción", precio: 5490, stock: 80 },
                { codigo: "ELE-01", nombre: "Rollos Cable NYA 2.5mm Rojo", categoria: "Electricidad y Gas", precio: 14990, stock: 15 },
                { codigo: "PIN-01", nombre: "Látex Interior Blanco 1 Galón", categoria: "Pinturas", precio: 19990, stock: 12 }
            ];
            localStorage.setItem("catalogo_productos", JSON.stringify(productosIniciales));
        }
        if (!localStorage.getItem("inventario_movimientos")) {
            const movimientosIniciales = [
                { codigo: "MAT-01", bodega: "Bodega Central", cantidad: 80, responsable: "Juan Pérez", fecha: "10/10/2026" },
                { codigo: "HER-01", bodega: "Bodega Norte", cantidad: 25, responsable: "Ana Soto", fecha: "11/10/2026" }
            ];
            localStorage.setItem("inventario_movimientos", JSON.stringify(movimientosIniciales));
        }
        if (!localStorage.getItem("despachos")) {
            const despachosIniciales = [
                { numOrden: "PED-101", direccion: "Av. Vicuña Mackenna 1234", comuna: "Santiago", fecha: "12/10/2026" }
            ];
            localStorage.setItem("despachos", JSON.stringify(despachosIniciales));
        }
        if (!localStorage.getItem("servicios")) {
            const serviciosIniciales = [
                { cliente: "Carlos Muñoz", servicio: "Taladro Industrial", dias: 3, telefono: "987654321" }
            ];
            localStorage.setItem("servicios", JSON.stringify(serviciosIniciales));
        }
        if (!localStorage.getItem("lista_usuarios_sistema")) {
            const usuariosIniciales = [
                { nombre: "Administrador General", email: "admin@ferre.cl", rol: "admin" },
                { nombre: "María González", email: "maria@ferre.cl", rol: "usuario" }
            ];
            localStorage.setItem("lista_usuarios_sistema", JSON.stringify(usuariosIniciales));
        }
    }
});
