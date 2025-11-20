import * as rl from "readline-sync";



interface Tarea {
  titulo: string;
  descripcion: string;
  dificultad: number;
  estado: number; 
  year: number;
  month: number;
  day: number;
  fechaDeCreacion: string;
}

const tareas: Tarea[] = [];


const base: [string, string, number][] = [
  ["Estudiar", "Repasar apuntes de la facu", 2],
  ["Entrenar", "Rutina de 30 minutos", 1],
  ["Comprar", "Ir al super a comprar frutas", 3]
];

// Cargar tareas iniciales
function cargarIniciales(): void {
  for (const t of base) {
    tareas.push({
      titulo: t[0],
      descripcion: t[1],
      dificultad: t[2],
      estado: 1,
      year: 2024,
      month: 1,
      day: 1,
      fechaDeCreacion: "01/01/2024"
    });
  }
}


function crearTarea(): void {
  const titulo = rl.question("Titulo: ");
  const descripcion = rl.question("Descripcion: ");
  const dificultad = rl.questionInt("Dificultad (1-3): ");

  const fecha = new Date();
  const year = fecha.getFullYear();
  const month = fecha.getMonth() + 1;
  const day = fecha.getDate();
  const fechaDeCreacion = `${day}/${month}/${year}`;

  tareas.push({
    titulo,
    descripcion,
    dificultad,
    estado: 1,
    year,
    month,
    day,
    fechaDeCreacion
  });

  console.log("\n✔ Tarea creada con exito.");
}

function mostrarTareas(): void {
  console.log("\n------ LISTA DE TAREAS ------");

  if (tareas.length === 0) {
    console.log("No hay tareas.\n");
    return;
  }

  let i = 1;
  for (const t of tareas) {
    console.log(
      `${i}. ${t.titulo} | ${t.descripcion} | Dificultad: ${t.dificultad} | Estado: ${
        t.estado === 1 ? "Pendiente" : "Completada"
      } | Creada: ${t.fechaDeCreacion}`
    );
    i++;
  }
}

function marcarComoCompletada(): void {
  if (tareas.length === 0) {
    console.log("No hay tareas.\n");
    return;
  }

  mostrarTareas();
  const index = rl.questionInt("Numero de tarea a completar: ") - 1;

  if (index < 0 || index >= tareas.length) {
    console.log("❌ Numero invalido.\n");
    return;
  }

  tareas[index].estado = 2;
  console.log("✔ Tarea marcada como completada.");
}

function eliminarTarea(): void {
  if (tareas.length === 0) {
    console.log("No hay tareas.\n");
    return;
  }

  mostrarTareas();
  const index = rl.questionInt("Numero de tarea a eliminar: ") - 1;

  if (index < 0 || index >= tareas.length) {
    console.log("❌ Numero invalido.\n");
    return;
  }

  tareas.splice(index, 1);
  console.log("✔ Tarea eliminada.");
}

function menu(): void {
  let opcion = 0;

  while (opcion !== 5) {
    console.log(`
===========================
     MENU DE TAREAS
===========================
1 - Crear tarea
2 - Mostrar tareas
3 - Completar tarea
4 - Eliminar tarea
5 - Salir
---------------------------
`);

    opcion = rl.questionInt("Elija una opcion: ");

    switch (opcion) {
      case 1:
        crearTarea();
        break;
      case 2:
        mostrarTareas();
        break;
      case 3:
        marcarComoCompletada();
        break;
      case 4:
        eliminarTarea();
        break;
      case 5:
        console.log("Saliendo...");
        break;
      default:
        console.log("❌ Opcion invalida.");
    }
  }
}



function main(): void {
  cargarIniciales();
  menu();
}

main();
