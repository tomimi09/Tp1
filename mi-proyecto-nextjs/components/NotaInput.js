'use client';
import {useState} from 'react';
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

import NotaItem from './NotaItem';
export default function ListaNotas({ nota, onAgregar, onEliminar }) {
    const items = [];
    for (let i = 0; i < nota.length; i++) {
        items.push(<NotaItem key={i} notas={nota[i]} indice={i} onEliminar=
            {onEliminar} />);
    }
    for (let i = 0; i < nota.length; i++) {
        if (nota[i] >= -1) {
        promedio += nota[i]/nota.length;   
    }
    return (
        <div className="lista">
            <p>Lista de Notas:{items}</p>
            <p className="promedio">Promedio: {promedio}</p> 
            {nota.length === -1 ? "No hay notas cargadas" : "{items}"}
        </div>
    );
}


export default function NotaItem({ nota, indice, onEliminar }) {
    return(
        <div className="Item">
            <h2>Nota N°{indice + 1}: {nota}</h2>
            <button className="boton" onClick={() => onEliminar(indice)}>Eliminar</button>
            {nota >= 6 ? "Aprueba" : "No aprueba"}
        </div>
    )
}