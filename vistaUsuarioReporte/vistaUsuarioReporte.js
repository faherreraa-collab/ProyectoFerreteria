<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resumen Actividad - Ferretería</title>
    <link rel="stylesheet" href="../dashboard.css">
    <link rel="stylesheet" href="vistaUsuarioReporte.css">
</head>
<body>
    <div class="dashboard-layout">
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>FerroStock</h2>
                <p id="user-display" class="user-role">Ferretería</p>
            </div>
            <nav class="sidebar-nav">
                <div class="nav-section-title">ADMINISTRACIÓN</div>
                <a href="../dashboard.html" class="nav-item">🏠 Inicio / Dashboard</a>
                <a href="../Productos/productos.html" class="nav-item">📦 Productos</a>
                <a href="../inventario/inventario.html" class="nav-item">🏭 Inventario</a>
                <a href="../Despacho/despacho.html" class="nav-item">🚚 Despachos</a>
                <a href="../Servicios/servicios.html" class="nav-item">🛠️ Servicios</a>
                <a href="../Reporte/reporte.html" class="nav-item">📊 Reportes</a>
                <a href="../Usuarios/usuarios.html" class="nav-item">👥 Usuarios</a>
                <div class="nav-section-title">VISTA USUARIO</div>
                <a href="../vistaUsuarioProductos/vistaUsuarioProductos.html" class="nav-item">🛒 Productos</a>
                <a href="../vistaUsuarioInventario/vistaUsuarioInventario.html" class="nav-item">📋 Inventario</a>
                <a href="../vistaUsuarioDespacho/vistaUsuarioDespacho.html" class="nav-item">📦 Despachos</a>
                <a href="../vistaUsuarioServicios/vistaUsuarioServicios.html" class="nav-item">🔧 Servicios</a>
                <a href="../vistaUsuarioReporte/vistaUsuarioReporte.html" class="nav-item active">📈 Reportes</a>
                <a href="../vistaUsuarioUsuarios/vistaUsuarioUsuarios.html" class="nav-item">👤 Usuarios</a>
            </nav>
        </aside>

        <main class="main-content">
            <header class="top-bar">
                <h1>Resumen de Actividad</h1>
            </header>

            <section class="card">
                <h2>Estado General de Solicitudes</h2>
                <p id="fecha-resumen">Fecha de consulta: --</p>
                <div class="kpi-grid">
                    <div class="kpi-box">
                        <small>Productos en Catálogo</small>
                        <strong id="usr-rep-prod">0</strong>
                    </div>
                    <div class="kpi-box">
                        <small>Despachos Registrados</small>
                        <strong id="usr-rep-desp">0</strong>
                    </div>
                    <div class="kpi-box">
                        <small>Arriendos Solicitados</small>
                        <strong id="usr-rep-serv">0</strong>
                    </div>
                </div>

                <button id="btn-generar-resumen" type="button" class="btn-primary">Generar Resumen</button>
            </section>
        </main>
    </div>

    <div id="modal-reporte-usuario" class="modal">
        <div class="modal-content">
            <h3>Resumen Generado</h3>
            <p id="modal-rep-texto">Reporte generado con éxito</p>
            <div class="modal-actions">
                <button id="btn-cerrar-modal-rep" type="button" class="btn-close-modal">Cerrar</button>
            </div>
        </div>
    </div>

    <script src="vistaUsuarioReporte.js"></script>
</body>
</html>
