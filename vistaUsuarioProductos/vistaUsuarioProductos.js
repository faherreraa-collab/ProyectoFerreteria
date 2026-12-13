document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-buscar-prod");
    const filtroSelect = document.getElementById("filtro-categoria");
    const grid = document.getElementById("grid-productos-usuario");
    const modal = document.getElementById("modal-producto");
    const modalTitulo = document.getElementById("modal-prod-titulo");
    const modalTexto = document.getElementById("modal-prod-texto");
    const btnCerrarModal = document.getElementById("btn-cerrar-modal-prod");

    mostrarProductos("Todas");

    // Aplica el filtro seleccionado al enviar el formulario
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        console.log("Filtrando por categoría:", filtroSelect.value);
        mostrarProductos(filtroSelect.value);
    });

    // Oculta el modal de producto al pulsar Cerrar
    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Filtra productos por categoría con for/if y abre el modal al seleccionar una tarjeta
    function mostrarProductos(categoriaElegida) {
        grid.innerHTML = "";
        const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
        const filtrados = [];

        for (let i = 0; i < productos.length; i++) {
            if (categoriaElegida === "Todas" || productos[i].categoria === categoriaElegida) {
                filtrados.push(productos[i]);
            }
        }

        if (filtrados.length === 0) {
            grid.innerHTML = "<p>No hay productos disponibles en esta categoría.</p>";
            return;
        }

        for (let i = 0; i < filtrados.length; i++) {
            const p = filtrados[i];
            const card = document.createElement("div");
            card.className = "prod-card";
            card.innerHTML = "<h4>" + p.nombre + "</h4>" +
                "<p class='cat'>" + p.categoria + "</p>" +
                "<p class='precio'>$" + p.precio + "</p>" +
                "<p class='stock'>Disponible: " + p.stock + " un.</p>";
            card.addEventListener("click", () => {
                console.log("Producto consultado:", p.nombre);
                modalTitulo.textContent = p.nombre;
                modalTexto.textContent = "Categoría: " + p.categoria + " | Precio: $" + p.precio + " | Stock disponible: " + p.stock + " un.";
                modal.style.display = "flex";
            });
            grid.appendChild(card);
        }
    }
});
