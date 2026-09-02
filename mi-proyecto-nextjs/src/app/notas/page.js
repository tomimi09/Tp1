"use client"
import { useState, useEffect } from react;
import ListaNotas from "./components/ListaNotas.js";
import styles from "./Notas.module.css";

export default function Notas() {
    const [notas, setNotas] = useState([8, 3, 10]);
    const [cargando, setCargando] = useState(true);


    const renderizarCargando = () => {
        if (cargando === true) {
        return (<div className = { styles.cargando } > ⏳Cargando notas... </div>);
    }
        if (!cargando) {
        return ( 
        <div 
            notas = { notas }
            onAgregar = { onAgregar }
            onEliminar = { onEliminar }> 
            <ListaNotas/> 
            </div>
        );
    }
}
    useEffect(() => {
         const Tempo = setTimeout(() => {
        setCargando(false);
    }, 2000);
    return () => clearTimeout(Tempo);
}, []);
    useEffect(() => {
    document.title = `Pio Promedios - ${notas.length} notas`;
}, [notas]);

    const agregarNota = (nota) => {
        const copia = [];
        notas.forEach((n) => copia.push(n));
        copia.push(nota);
        setNotas(copia);
};

    const eliminarNota = (indice) => {
        const copia = [];
        notas.forEach((n, i) => {
        if (i !== indice) copia.push(n);
    });
    setNotas(copia);
};

return ( 
    <div className = "contenedor" >
    <h1> Página de Notas </h1> 
    { renderizarCargando() } 
    </div>
);


}