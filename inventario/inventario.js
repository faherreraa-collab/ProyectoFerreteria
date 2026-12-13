document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-inventario");
    const codigoInput = document.getElementById("inv-codigo");
    const bodegaSelect = document.getElementById("bodega");
    const cantidadInput = document.getElementById("cantidad");
    const responsableInput = document.getElementById("responsable");
    const tablaBody = document.querySelector("#tabla-inventario tbody");

    renderizarMovimientos();

    // Valida el movimiento de bodega y lo guarda con la fecha actual
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const codigo = codigoInput.value.trim();
        const bodega = bodegaSelect.value;
        const cantidad = parseInt(cantidadInput.value, 10);
        const responsable = responsableInput.value.trim();

        if (!codigo || !bodega || isNaN(cantidad) || !responsable) {
            alert("Complete todos los campos del movimiento.");
            return;
        }
        if (cantidad <= 0) {
            alert("La cantidad debe ser mayor que 0.");
            return;
        }

        const movimientos = JSON.parse(localStorage.getItem("inventario_movimientos")) || [];
        const nuevoMov = {
            fecha: new Date().toLocaleDateString("es-CL"),
            codigo,
            bodega,
            cantidad,
            responsable
        };
        movimientos.push(nuevoMov);
        localStorage.setItem("inventario_movimientos", JSON.stringify(movimientos));

        console.log("Movimiento registrado:", nuevoMov);
        form.reset();
        renderizarMovimientos();
    });

    // Carga los movimientos en la tabla usando un bucle for
    function renderizarMovimientos() {
        tablaBody.innerHTML = "";
        const movimientos = JSON.parse(localStorage.getItem("inventario_movimientos")) || [];

        for (let i = 0; i < movimientos.length; i++) {
            const m = movimientos[i];
            const tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + m.fecha + "</td>" +
                "<td>" + m.codigo + "</td>" +
                "<td>" + m.bodega + "</td>" +
                "<td>" + m.cantidad + "</td>" +
                "<td>" + m.responsable + "</td>";
            tablaBody.appendChild(tr);
        }
    }
});

