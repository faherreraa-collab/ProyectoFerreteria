document.addEventListener("DOMContentLoaded", () => {
    const productos = JSON.parse(localStorage.getItem("catalogo_productos")) || [];
    const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
    const servicios = JSON.parse(localStorage.getItem("servicios")) || [];

    // Acumula el valor monetario total del catálogo con un bucle for
    let valorTotalStock = 0;
    for (let i = 0; i < productos.length; i++) {
        valorTotalStock += (productos[i].precio * productos[i].stock);
    }

    document.getElementById("rep-productos").textContent = productos.length;
    document.getElementById("rep-valor-stock").textContent = "$" + valorTotalStock.toLocaleString("es-CL");
    document.getElementById("rep-despachos").textContent = despachos.length;
    document.getElementById("rep-servicios").textContent = servicios.length;
});
