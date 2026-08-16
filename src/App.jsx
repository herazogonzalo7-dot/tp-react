//Importación de componentes
import Navbar from "./components/Navbar/Navbar";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";

//Creación de las variables (constantes) y arrays con la información que se va a mostrar
function App() {
  const tituloSitio = "Librería Rayuela";
  const enlacesNavegacion = ["Inicio", "Libros", "Contacto"];

  //Creación de arrays de abjetos libros con sus propiedades (id, título, autor y precio)
  const catalogoLibros = [
    { id: 1, titulo: "El extranjero", autor: "Albert Camus", precio: "$35.000" },
    { id: 2, titulo: "Metamorfósis", autor: "Kafka Franz", precio: "$29.000" },
    { id: 3, titulo: "El príncipe de Maquiavelo", autor: "Nicolas Maquiavelo", precio: "$40.000" },
    { id: 4, titulo: "El Túnel", autor: "Ernesto Sábato", precio: "$38.000" }
  ];

  return (
    <div>
      {/*Se pasan los props a los componentes hijos*/}
      <Navbar titulo={tituloSitio} links={enlacesNavegacion} />
      <Main tituloSeccion="Catálogo - Libros Destacados" libros={catalogoLibros} />
      <Footer textoCopyright="© 2026 Librería Rayuela - Todos los derechos reservados." />
    </div>
  );
}

export default App;