const btnAgregar = document.getElementById('btnAgregar');
const tableEstudiantes = document.getElementById('tableEstudiantes');

const nombre = document.getElementById('nombre');
const cuenta = document.getElementById('cuenta');
const carrera = document.getElementById('carrera');

let estudiantes = [];
let indiceEditando = null;

btnAgregar.addEventListener('click', () => {

    if (nombre.value === '' || cuenta.value === '' || carrera.value === '') {
        alert('Por favor, complete todos los campos.');
        return;
    }

    const estudiante = {
        nombre: nombre.value,
        cuenta: cuenta.value,
        carrera: carrera.value
    };

    // Agregar o actualizar
    if (indiceEditando === null) {
        estudiantes.push(estudiante);
    } else {
        estudiantes[indiceEditando] = estudiante;
        indiceEditando = null;
        btnAgregar.textContent = 'Registrar';
    }

    limpiarCampos();
    renderizarTabla();
});

function renderizarTabla() {

    tableEstudiantes.innerHTML = '';

    estudiantes.forEach((estudiante, index) => {

        tableEstudiantes.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.cuenta}</td>
                <td>${estudiante.carrera}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                            onclick="editarEstudiante(${index})">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm"
                            onclick="eliminarEstudiante(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function editarEstudiante(index) {

    const estudiante = estudiantes[index];

    nombre.value = estudiante.nombre;
    cuenta.value = estudiante.cuenta;
    carrera.value = estudiante.carrera;

    indiceEditando = index;

    btnAgregar.textContent = 'Actualizar';
}

function eliminarEstudiante(index) {

    const confirmar = confirm('¿Desea eliminar este registro?');

    if (confirmar) {

        estudiantes.splice(index, 1);

        // Si estaba editando esa fila
        if (indiceEditando === index) {
            indiceEditando = null;
            btnAgregar.textContent = 'Registrar';
            limpiarCampos();
        }

        renderizarTabla();
    }
}

function limpiarCampos() {
    nombre.value = '';
    cuenta.value = '';
    carrera.value = '';
}

window.editarEstudiante = editarEstudiante;
window.eliminarEstudiante = eliminarEstudiante;