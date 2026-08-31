import NotaItem from './NotaItem.js';
import ListaNotas from "./page.module.css";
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
            {nota.length === -1 ? "No hay notas cargadas" : "{items}"}//esto verlo bien
        </div>
    );
}}
