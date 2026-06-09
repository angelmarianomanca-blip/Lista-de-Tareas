

const Tareas= "http://localhost:5000/Tareas"



async function post(nTarea, Tarea, estado){
    try{
        await fetch(Tareas,{
            method: "POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                Id:Number(nTarea),
                Nombre: Tarea,
                Estado: estado ==="false"
            })
        })
    }
    catch(error){
        console.error()
    }
}

function agregar() {
    let nTarea = document.getElementById("Numero").value.trim();
    let Tarea = document.getElementById("Tarea").value.trim();
    let estado = document.getElementById("Estado").checked;

    post(nTarea, Tarea, estado);
    api();
}
async function api (){
    try{
        const response= await fetch(Tareas)
        const Data = await response.json()
        
        let Tabla= document.getElementById("tabla-body")
        
        Tabla.innerHTML = ""; // limpiar antes
        
        Data.forEach(t => {
            Tabla.innerHTML += `
            <tr>
            <td scope="row">${t.Id}</td>
            <td>${t.Nombre}</td>
            <td>${t.Estado}</td>
            <td><input 
                type="checkbox" 
                ${t.Estado ? "checked" : ""} 
                onchange="cambiarEstado('${t.id}', this)"
              ></td>
            <td>
            <button onclick="Eliminar('${t.id}')" type="button" class="btn btn-danger">Eliminar</button>
          <button onclick='cargarFormulario("${t.id}", ${t.Id}, ${JSON.stringify(t.Nombre)}, ${t.Estado})'class="btn btn-warning">Modificar</button>
            
            </td>
            </tr>
            `;
         
        });
         

    }
    catch(error){
        console.log(error)
    }
}

api();


async function Eliminar(id) {

  let confirmar = confirm("¿Seguro que querés eliminar esta tarea?");

  if (!confirmar) return; 

  await fetch(`${Tareas}/${id}`, {
    method: "DELETE"
  });

  api(); 
}


 function cargarFormulario(id, numero, nombre, estado) {
   
   document.getElementById("btnGuardar").style.display = "block"; // mostrar botón
  console.log(id, numero, nombre, estado); 

  document.getElementById("Numero").value = numero;
  document.getElementById("Tarea").value = nombre;
  document.getElementById("Estado").checked = estado;

  document.getElementById("btnGuardar").dataset.id = id;
   document.getElementById("btnAgregar").style.display = "none"; // ocultar botón Agregar
}
console.log("btnGuardar:", document.getElementById("btnGuardar"));

document.getElementById("btnGuardar").addEventListener("click", async () => {

  const id = document.getElementById("btnGuardar").dataset.id;

  if (!id) {
    alert("Seleccioná una tarea");
    return;
  }

  const nTarea = document.getElementById("Numero").value;
  const Nombre = document.getElementById("Tarea").value;
  const estado = document.getElementById("Estado").checked;

  await fetch(`${Tareas}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      id: id,
      Id: nTarea,
      Nombre: Nombre,
      Estado: estado
    })
  });

  api(); 
});

async function cambiarEstado(id, checkbox) {

  const nuevoEstado = checkbox.checked;

  await fetch(`${Tareas}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      Estado: nuevoEstado
    })
  });

  console.log("Estado actualizado:", nuevoEstado);
}
cambiarEstado();