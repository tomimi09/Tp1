import NotaItem from './NotaItem.js';
import NotaInput from "./NotaInput.js";
import styles from "./ListaNotas.module.css";
export default function ListaNotas({ notas, onAgregar, onEliminar }) {
    const items = [];
    for (let i = 0; i < notas.length; i++) {
        items.push( < NotaItem key = { i }
            notas = { notas[i] }
            indice = { i }
            onEliminar = { onEliminar }
            />);
        }
        for (let i = 0; i < notas.length; i++) {
            if (notas[i] >= -1) {
                promedio += notas[i] / notas.length;
            }
            return ( 
                    <div className = { styles.lista } >
                        <NotaInput onAgregar={onAgregar} />
                        <p> Lista de Notas: { items } </p> 
                        <p className={styles.promedio} > Promedio: {promedio} </p> 
                        {notas.length === 0 ? "No hay notas cargadas" : "{items}"}
                    </div>
            );
        }
    }