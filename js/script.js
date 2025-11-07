//Agregar nuevos libros a la biblioteca
//Marcar libros como leídos/no leídos 
//Eliminar libros de la biblioteca

const STORAGE_KEY = 'bibliotecaPersonal';
let libros = []; 


function cargarLibros() {
const datosGuardados = localStorage.getItem(STORAGE_KEY);
if (datosGuardados) {
 const librosData = JSON.parse(datosGuardados); 
 libros = librosData.map(data => new Libro(data.titulo, data.autor, data.genero, data.leido)); }
}


function guardarLibros() {
 const librosJSON = JSON.stringify(libros); 
 localStorage.setItem(STORAGE_KEY, librosJSON); 
}

function renderizarLibros() {
 const listaLibrosDiv = document.getElementById('lista-libros');
 listaLibrosDiv.innerHTML = ''; 

 libros.forEach(libro => {
 const libroDiv = document.createElement('div');
 libroDiv.classList.add('libro');
        
 // Estilo visual 
 if (libro.leido) {
 libroDiv.style.backgroundColor = '#e6ffe6';
 }
 libroDiv.innerHTML = `
 <h3>${libro.titulo}</h3>
 <p>Autor: ${libro.autor}</p>
 <p>Género: ${libro.genero}</p>
 <p>Estado: 
 <span id="estado-${libro.id}">${libro.leido ? 'Leído' : 'No Leído'}</span>
 </p>
 <button data-id="${libro.id}" class="btn-marcar">${libro.leido ? 'Marcar como No Leído' : 'Marcar como Leído'}</button> 
 <button data-id="${libro.id}" class="btn-eliminar" style="background-color: #ffa78fff; color: white;">Eliminar</button>  `;
        
listaLibrosDiv.appendChild(libroDiv);
 });

 asignarEventosMarcar();
}


function manejarEnvioFormulario(e) {
 e.preventDefault(); // Evita que la página se recargue
    const titulo = document.getElementById('titulo').value;
    const autor = document.getElementById('autor').value;
    const genero = document.getElementById('genero').value;

    
    const nuevoLibro = new Libro(titulo, autor, genero); 
    libros.push(nuevoLibro); 
    
    guardarLibros(); 
    
    renderizarLibros();
   
    document.getElementById('form-libro').reset();
}


function asignarEventosMarcar() {
    document.querySelectorAll('.btn-marcar').forEach(button => {
        button.addEventListener('click', (e) => {
            const libroId = parseInt(e.target.dataset.id);
            manejarMarcarLibro(libroId);
        });
    });
}

/**
@param {number} id 
 */
function manejarMarcarLibro(id) {
  const libroIndex = libros.findIndex(libro => libro.id === id);

if (libroIndex > -1) {
 const libro = libros[libroIndex];
 libro.leido = !libro.leido; 
     guardarLibros(); 
        
    renderizarLibros(); 
    }
}


function inicializarApp() {
    cargarLibros(); 
    renderizarLibros(); 
    
    const formLibro = document.getElementById('form-libro');
    formLibro.addEventListener('submit', manejarEnvioFormulario);
}

inicializarApp();

