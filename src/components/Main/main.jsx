import styles from "./Main.module.css";

function Main({ tituloSeccion, libros }) {
  return (
    <main className={styles.mainContainer}>
      <h2>{tituloSeccion}</h2>
      <div className={styles.gridLibros}>
        {/*Renderizado de objetos (el arreglo de los libros) con .map (proceso mediante el cual react toma el código JSX y lo transforma en elementos visuales que entiende el navegador)*/}
        {libros.map((libro) => (
          <div key={libro.id} className={styles.card}>
            <h3>{libro.titulo}</h3>
            <p className={styles.autor}>Autor: {libro.autor}</p>
            <span className={styles.precio}>{libro.precio}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Main;