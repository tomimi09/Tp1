import styles from ".NotaItem.module.css";
export default function NotaItem({ nota, indice, onEliminar }) {
    return(
        <div className={styles.item}>
            <h2>Nota N°{indice + 1}: {nota}</h2>
            <button className={styles.boton} onClick={() => onEliminar(indice)}>Eliminar</button>
            {nota >= 6 ? "Aprueba" : "No aprueba"}
        </div>
    )
}