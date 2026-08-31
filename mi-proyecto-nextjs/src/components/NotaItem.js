import NotaItem from "./page.module.css";
export default function NotaItem({ nota, indice, onEliminar }) {
    return(
        <div className="Item">
            <h2>Nota N°{indice + 1}: {nota}</h2>
            <button className="boton" onClick={() => onEliminar(indice)}>Eliminar</button>
            {nota >= 6 ? "Aprueba" : "No aprueba"}
        </div>
    )
}