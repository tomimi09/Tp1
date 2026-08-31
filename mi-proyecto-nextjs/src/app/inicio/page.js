"use client"
import { useState, useEffect, use } from "react";
import Home from "./page.module.css";
export default function Inicio() {
    const [alumno, setAlumno] = useState("");
    const [mostrarAyuda, setMostrarAyuda] = useState(false);

    useEffect(() => {
        document.title = "Pio Promedios-Inicio";
    }, []);
    useEffect(() => {
        console.log("El alumno cambio", alumno);
    }, [alumno]);
    const MostrarAlumno = (event) => {
        setAlumno(event.target.value);
    }
    const MostrarAyuda = () => {
        setMostrarAyuda(!mostrarAyuda);
    }
    return (
        <div className="pagina">
            <div className="columna">
                <h1 clasName="bienvenida">Bienvenido a la página de inicio</h1>
                <input
                    type="text"
                    value={alumno}
                    onChange={MostrarAlumno}
                    placeholder="ingresa tu nombre"
                    className="input"
                />

                <button className="boton" onClick={MostrarAyuda}>
                    Mostrar/Ocultar ayuda
                </button>
                {mostrarAyuda && <p>
                    <ul className="ayuda">
                        <li>Ingresá tu nombre</li>
                        <li>Consultá tus notas</li>
                        <li>Revisá tu promedio</li>
                    </ul>
                </p>}


                <p className="mensaje">{alumno === "" ? "Por favor, ingresá tu nombre para continuar." : `¡Hola, ${alumno}!, si queres ver tus notas y promedio ingresa en esta ruta:http://localhost:3000/notas`}</p>
            </div>
        </div>
    )
}