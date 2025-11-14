console.log("=== SISTEMA DE GESTIÓN DE BIBLIOTECA ===\n");

// Base de datos de libros
//Array de objetos que representan libros
const libros = [
  { id: 1, titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", genero: "Programación", disponible: true },
  { id: 2, titulo: "Clean Code", autor: "Robert C. Martin", genero: "Programación", disponible: false },
  { id: 3, titulo: "The Pragmatic Programmer", autor: "Andrew Hunt", genero: "Programación", disponible: true },
  { id: 4, titulo: "1984", autor: "George Orwell", genero: "Ficción", disponible: true },
  { id: 5, titulo: "To Kill a Mockingbird", autor: "Harper Lee", genero: "Ficción", disponible: false }
];

// Sistema de gestión
//objeto que contiene métodos para gestionar la biblioteca
const biblioteca = {
  // Obtener libros disponibles
  // Utiliza función flecha, lo que da un código más conciso y mantiene el 'this' léxico
  obtenerDisponibles() {
    return libros.filter(libro => libro.disponible);
  },

  // Buscar libros por título o autor
  //método que busca libros según un criterio dado
  //closure para mantener el contexto de 'libros'
  buscar(criterio) {
    const termino = criterio.toLowerCase();
    return libros.filter(libro =>
      libro.titulo.toLowerCase().includes(termino) ||
      libro.autor.toLowerCase().includes(termino) 
    );
  },

  // Prestar libro
  //metodo para prestar un libro
  prestar(id) {
    const libro = libros.find(l => l.id === id);
    if (!libro) return { exito: false, mensaje: "Libro no encontrado" };
    if (!libro.disponible) return { exito: false, mensaje: "Libro no disponible" };

    libro.disponible = false;
    return { exito: true, mensaje: `Libro "${libro.titulo}" prestado exitosamente` };
  },

  // Devolver libro
  //metodo para devolver un libro
  devolver(id) {
    const libro = libros.find(l => l.id === id);
    if (!libro) return { exito: false, mensaje: "Libro no encontrado" };
    if (libro.disponible) return { exito: false, mensaje: "Este libro ya está disponible" };

    libro.disponible = true;
    return { exito: true, mensaje: `Libro "${libro.titulo}" devuelto exitosamente` };
  },

  // Estadísticas
  //método para obtener estadísticas de la biblioteca
  obtenerEstadisticas() {
    const total = libros.length;
    const disponibles = libros.filter(l => l.disponible).length;
    const prestados = total - disponibles;

    // Agrupar por género usando reduce
    // Para cada libro, acumula (incrementa) la cantidad de libros por género
    const porGenero = libros.reduce((acc, libro) => {
      acc[libro.genero] = (acc[libro.genero] || 0) + 1;
      return acc;
    }, {});

    return { total, disponibles, prestados, porGenero };
  }
};

// Demostraciones prácticas
console.log("📚 LIBROS DISPONIBLES:");
biblioteca.obtenerDisponibles().forEach(({ titulo, autor }) => {
  console.log(`- "${titulo}" por ${autor}`);
});

console.log("\n🔍 BÚSQUEDA 'JavaScript':");
biblioteca.buscar("JavaScript").forEach(({ titulo, autor }) => {
  console.log(`- "${titulo}" por ${autor}`);
});

console.log("\n📊 ESTADÍSTICAS:");
const stats = biblioteca.obtenerEstadisticas();
console.log(`Total de libros: ${stats.total}`);
console.log(`Disponibles: ${stats.disponibles}`);
console.log(`Prestados: ${stats.prestados}`);
console.log("Por género:", stats.porGenero);

console.log("\n📖 OPERACIONES DE PRÉSTAMO:");
console.log(biblioteca.prestar(1).mensaje);
console.log(biblioteca.prestar(1).mensaje); // Intento fallido
console.log(biblioteca.devolver(1).mensaje);

console.log("\n=== DEMOSTRACIÓN DE DESTRUCTURING ===\n");

// Función que usa destructuring extensivamente
function procesarPrestamo({ id, titulo, autor, disponible }) {
      // Aquí destructuramos el objeto recibido directamente en los parámetros
  if (!disponible) {
    return `❌ "${titulo}" no está disponible`;
  }

  const resultado = biblioteca.prestar(id);
  return resultado.exito ? `✅ ${resultado.mensaje}` : `❌ ${resultado.mensaje}`;
}

// Procesar múltiples libros con destructuring
const librosParaProcesar = [
  { id: 1, titulo: "JavaScript: The Good Parts", autor: "Douglas Crockford", disponible: true },
  { id: 4, titulo: "1984", autor: "George Orwell", disponible: true }
];

librosParaProcesar.forEach(libro => {
  console.log(procesarPrestamo(libro));
});

// Destructuring en bucles
// Destructurando cada objeto libro dentro del loop para extraer campos específicos
console.log("\n📋 LISTADO DE LIBROS CON DESTRUCTURING:");
for (const { titulo, autor, genero, disponible } of libros) {
  const estado = disponible ? "✅ Disponible" : "❌ Prestado";
  console.log(`${titulo} - ${autor} (${genero}) ${estado}`);
}

// Estadísticas avanzadas usando métodos modernos
console.log("\n🎯 ANÁLISIS AVANZADO:");
const librosPorGenero = libros.reduce((acc, { genero, disponible }) => {
  if (!acc[genero]) acc[genero] = { total: 0, disponibles: 0 };
  acc[genero].total++;
  if (disponible) acc[genero].disponibles++;
  return acc;
}, {});

Object.entries(librosPorGenero).forEach(([genero, stats]) => {
  console.log(`${genero}: ${stats.disponibles}/${stats.total} disponibles`);
});

console.log("\n=== FIN DE LA DEMOSTRACIÓN ===");

const calculoMultasDiasAtraso = (diasAtraso, tarifaDiaria = 500) => {
  // Función flecha para calcular multas por días de atraso
  console.log(`Calculando multa por ${diasAtraso} días de atraso a una tarifa diaria de $${tarifaDiaria}`);
  const calculoMultaTotal = diasAtraso * tarifaDiaria;
  const formatoPesos = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' });
  console.log(`Calculo multa formato pesos: ${formatoPesos.format(calculoMultaTotal)}`);
  const calculoMultaTotalFormateado = formatoPesos.format(calculoMultaTotal);
  console.log(`Calculo multa total formateado: ${calculoMultaTotalFormateado}`);
  return calculoMultaTotalFormateado;
}

const busquedaAvanzadaXMultiplesCriterios = (criterios) => {
  // Función que busca libros que cumplan múltiples criterios usando filter y some
  const filterBusqueda = libros.filter(libro =>
    Object.entries(criterios).some(([clave, valor]) =>
      libro[clave] && libro[clave].toString().toLowerCase().includes(valor.toString().toLowerCase())
    )
  );
  console.log(`Búsqueda avanzada con criterios:`, filterBusqueda);
  return filterBusqueda
}

const resportePopularidadLibros = () => {
  // Función que genera un reporte de popularidad por género
  const reporte = libros.reduce((acc, { genero }) => {
    acc[genero] = (acc[genero] || 0) + 1;
    return acc;
  }, {});
  console.log(`Reporte de popularidad:`, reporte);
  return reporte;
}

// Ejemplo de uso de las nuevas funciones
console.log("\n💰 CÁLCULO DE MULTAS:");
const multa = calculoMultasDiasAtraso(34);
console.log(`Multa total: $${multa}`);

console.log("\n🔎 BÚSQUEDA AVANZADA POR MÚLTIPLES CRITERIOS:");
const resultadosBusqueda = busquedaAvanzadaXMultiplesCriterios({ autor: "Martin", genero: "Programación" });
resultadosBusqueda.forEach(({ titulo, autor }) => {
  console.log(`- "${titulo}" por ${autor}`);
});
console.log("\n📈 REPORTE DE POPULARIDAD DE LIBROS:");
const reportePopularidad = resportePopularidadLibros();
Object.entries(reportePopularidad).forEach(([genero, cantidad]) => {
  console.log(`Género: ${genero}, Cantidad de libros: ${cantidad}`);
});