const obj = document.getElementById("contenedor");

fetch("usuarios.json").then(response => {
    if (!response.ok) {
        throw new Error("Error al cargar json");
    }
    return response.json();
}).then(datos => {
    let a = document.createElement("a");
    a.textContent = "hola";
})