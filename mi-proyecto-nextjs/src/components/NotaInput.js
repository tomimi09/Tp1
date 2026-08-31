'use client';
import {useState} from 'react';
import NotaInput from "./page.module.css";
export default function NotaInput({Onchange, OnAgregar}) {
    const [nota, setNota] = useState("");

const CambiarNota = (event) => {
    const NotaModificada = console.log(event.target.value);
    setNota(NotaModificada);
};
const AgregarNota = () => {
    onAgregar(Number(nota));
    setNota("");
}
return (
    <div className="contenedorInput">
       <input 
            type="number"
            onChange={CambiarNota}
            placeholder="Ingrese una nota"
            className="input"
            value={nota}
       > </input>
        <h1>Tu nota es: {nota}</h1>
        <button 
            className="boton"
           //preguntar
            disabled={nota === "" || nota < 0 || nota > 10}
            onClick={AgregarNota}
        >
            Agregar Nota
        </button>
        {(nota === "" || nota < 0 || nota > 10) && (<p className="error">Ingresá una nota entre 0 y 10</p>)}
        
    </div>
  );
}



