const url = 'https://rickandmortyapi.com/api/character';
const contenedor = document.getElementById("cart");

// Crear una función asíncrona para hacer la petición
async function obtenerDatos() {

  try {
    // Realizar la petición HTTP GET
    const respuesta = await fetch(url);

    // Validar si la respuesta es correcta
    if (!respuesta.ok) {
      throw new Error('Ocurrió un problema');
      return;
    }

    // Convertir la respuesta a formato JSON
    const datos = await respuesta.json();

    // Mostrar los datos en la página web
    for await (const elemento of datos.results) {
      let estado;
      if (elemento.status == 'Alive') {
          estado = `<p class="estado alive">Status ${elemento.status}</p>`
        } else if (elemento.status == 'Dead') {
          estado = `<p class="estado dead">Status ${elemento.status}</p>` 
        } else {
          estado = `<p class="estado unknown">Status ${elemento.status}</p>`
      }
      const nuevoDiv = document.createElement('resultado');
      nuevoDiv.className = 'resultado';
      nuevoDiv.innerHTML = `
        <div class="imagen">
        <img src="${elemento.image}" alt="${elemento.name}"></div>` +
        `<p class="nombre">${elemento.name}</p>` +
        estado +
        `<p class="genero">Género ${elemento.gender}</p>
      `;
      contenedor.appendChild(nuevoDiv);
    }

  } catch (err) {
    // Capturar cualquier error de red o de código
    showError("Ha ocurrido un error. " + err);
    console.error(err);
  }
}

function showError(mensaje) {
  contenedor.innerHTML = `<p class="error">${mensaje}</p>`;
}

obtenerDatos();