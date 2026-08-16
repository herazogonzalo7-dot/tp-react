import styles from "./Footer.module.css";

//Acá se recibe la prop "TextoCopyrigth" definida en APP.jsx y la renderiza de modo que se muestra un elemento visual 
function Footer({ textoCopyright }) {
  return (
    <footer className={styles.footer}>
      <p>{textoCopyright}</p>
    </footer>
  );
}

export default Footer;