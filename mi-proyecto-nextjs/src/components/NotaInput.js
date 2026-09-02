'use client';
import {useState} from 'react';
import styles from "./NotaInput.module.css";
export default function NotaInput({Onchange, OnAgregar}) {
    const [nota, setNota] = useState(" ");

const CambiarNota = (event) => {
    const NotaModificada = console.log(event.target.value);
    setNota(NotaModificada);
};
const AgregarNota = () => {
    onAgregar(Number(nota));
    setNota("");
}
return (
    <div className={styles.contenedorInput}>
       <input 
            type="number"
            onChange={CambiarNota}
            placeholder="Ingrese una nota"
            className={styles.input}
            value={nota}
       />
        <h1>Tu nota es: {nota}</h1>
        <button 
            className={styles.boton}
            disabled={nota === "" || nota < 0 || nota > 10}
            onClick={AgregarNota}
        >
            Agregar Nota
        </button>
        {(nota === "" || nota < 0 || nota > 10) && (<p className={styles.error}>Ingresá una nota entre 0 y 10</p>)}
        
    </div>
  );
}



