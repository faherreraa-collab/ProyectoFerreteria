document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-despacho");
    const numOrdenInput = document.getElementById("num-orden");
    const direccionInput = document.getElementById("direccion");
    const comunaSelect = document.getElementById("comuna");
    const rangoFechaSelect = document.getElementById("rango-fecha");
    const tablaBody = document.querySelector("#tabla-despachos tbody");

    const fechaHoy = new Date().toLocaleDateString("es-CL");

    renderizarDespachos();

    // Valida los datos del despacho y bloquea fechas pasadas
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const numOrden = numOrdenInput.value.trim();
        const direccion = direccionInput.value.trim();
        const comuna = comunaSelect.value;
        const rangoFecha = rangoFechaSelect.value;

        if (!numOrden || !direccion || !comuna || !rangoFecha) {
            alert("Complete todos los campos del despacho.");
            return;
        }
        if (numOrden.length < 4) {
            alert("El número de orden debe tener al menos 4 caracteres.");
            return;
        }
        if (rangoFecha.includes("pasada")) {
            alert("No se puede programar una fecha pasada. Hoy es " + fechaHoy + ".");
            return;
        }

        const despachos = JSON.parse(localStorage.getItem("despachos")) || [];
        despachos.push({
            numOrden,
            direccion,
            comuna,
            fecha: rangoFecha + " (" + fechaHoy + ")"
        });
        localStorage.setItem("despachos", JSON.stringify(despachos));

        console.log("Despacho programado:", numOrden);
        form.reset();
        renderizarDespachos();
    });

    // Dibuja los despachos en la tabla usando un bucle for
    function renderizarDespachos() {
        tablaBody.innerHTML = "";
        const despachos = JSON.parse(localStorage.getItem("despachos")) || [];

        for (let i = 0; i < despachos.length; i++) {
            const d = despachos[i];
            const tr = document.createElement("tr");
            tr.innerHTML =
                "<td>" + d.numOrden + "</td>" +
                "<td>" + d.direccion + "</td>" +
                "<td>" + d.comuna + "</td>" +
                "<td>" + d.fecha + "</td>";
            tablaBody.appendChild(tr);
        }
    }
});