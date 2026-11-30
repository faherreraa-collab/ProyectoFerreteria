document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-producto");
    const codigoInput = document.getElementById("codigo");
    const nombreInput = document.getElementById("nombre");
    const categoriaSelect = document.getElementById("categoria");
    const precioInput = document.getElementById("precio");
    const stockInput = document.getElementById("stock");
    const tablaBody = document.querySelector("#tabla-productos tbody");

    renderizarProductos();

    // Valida los campos del formulario y registra un nuevo producto
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const codigo = codigoInput.value.trim();
        const nombre = nombreInput.value.trim();
        const categoria = categoriaSelect.value;
        const precio = parseFloat(precioInput.value);
        const stock = parseInt(stockInput.value, 10);

        if (!codigo || !nombre || !categoria || isNaN(precio) || isNaN(stock)) {
            alert("Por favor, complete todos los campos correctamente.");
            return;
        }
        if (precio <= 0) {
            alert("El precio debe ser mayor que 0.");
            return;
        }
        if (stock < 0) {
            alert("El stock no puede ser negativo.");
            return;
        }

        const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
        productos.push({ codigo, nombre, categoria, precio, stock });
        localStorage.setItem("catalogo_productos", JSON.stringify(productos));

        console.log("Producto guardado:", nombre);
        form.reset();
        renderizarProductos();
    });

    // Construye las filas de la tabla usando un bucle for y asigna eliminación por índice
    function renderizarProductos() {
        tablaBody.innerHTML = "";
        const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];

        for (let i = 0; i < productos.length; i++) {
            const p = productos[i];
            const tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + p.codigo + "</td>" +
                "<td>" + p.nombre + "</td>" +
                "<td>" + p.categoria + "</td>" +
                "<td>$" + p.precio + "</td>" +
                "<td>" + p.stock + "</td>" +
                "<td><button class='btn-danger' data-index='" + i + "'>Eliminar</button></td>";

            tr.querySelector(".btn-danger").addEventListener("click", () => {
                eliminarProducto(i);
            });
            tablaBody.appendChild(tr);
        }
    }

    // Elimina un producto del arreglo en localStorage y refresca la tabla
    function eliminarProducto(index) {
        const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
        productos.splice(index, 1);
        localStorage.setItem("catalogo_productos", JSON.stringify(productos));
        console.log("Producto eliminado en posición:", index);
        renderizarProductos();
    }
});
