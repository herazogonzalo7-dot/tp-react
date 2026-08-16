//Se importan los estilos CSS
import styles from "./Navbar.module.css";

//Se desestructuran los props 
function Navbar({ titulo, links }) {
  return (
    //Se aplica CSS de forma aislada mediante styles.nombreClase
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>{titulo}</h1>
      <ul className={styles.navList}>
        {links.map((link, index) => (
          <li key={index} className={styles.navItem}>
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
