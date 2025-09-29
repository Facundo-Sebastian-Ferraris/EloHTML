const contenedor = document.getElementById("contenedor");

contenedor.innerHTML = "<p>Cargando datos...</p>";

fetch("./usuarios.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error al cargar el JSON");
        }
        return response.json();
    })
    .then(datos => {
        contenedor.innerHTML = "";

        if (datos && Array.isArray(datos) && datos.length > 0) {
            datos.forEach(usuario => {
                let div_usuario = document.createElement("div");
                div_usuario.className = "usuario";

                let h3_nombre = document.createElement("h3");
                h3_nombre.textContent = `${usuario.nombre} ${usuario.apellido}`;

                div_usuario.appendChild(h3_nombre);

                Object.entries(usuario.puntaje).forEach(([juego, puntaje]) => {
                    let p_puntaje = document.createElement("p");
                    p_puntaje.textContent = `${juego}: ${puntaje}`;
                    div_usuario.appendChild(p_puntaje);
                });

                contenedor.appendChild(div_usuario);
            });
        } else {
            contenedor.innerHTML = '<p class="error">No se encontraron datos.</p>';
        }
    })
    .catch(error => {
        contenedor.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    });