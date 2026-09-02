import NotaItem from './NotaItem.js';
import NotaInput from "./NotaInput.js";
import styles from "./ListaNotas.module.css";
export default function ListaNotas({ nota, onAgregar, onEliminar }) {
    const items = [];
    for (let i = 0; i < nota.length; i++) {
        items.push( < NotaItem key = { i }
            notas = { nota[i] }
            indice = { i }
            onEliminar = { onEliminar }
            />);
        }
        for (let i = 0; i < nota.length; i++) {
            if (nota[i] >= -1) {
                promedio += nota[i] / nota.length;
            }
            return ( <
                div className = { styles.lista } >
                <
                p > Lista de Notas: { items } < /p> <p className={styles.promedio} > Promedio: {promedio} < /p > { nota.length === -1 ? "No hay notas cargadas" : "{items}" }

                /div>
            );
        }
    }