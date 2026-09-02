"use client"
import { useState, useEffect } from react;
export default function() {
    const [notas, setNotas] = useState([8, 3, 10]);
    const [cargando, setCargando] = useState(true);
}
useEffect(() => {
            setTimeout(() => {
                    setCargando(false);
                }
            }); useEffect(() => {
            document.title = "Pio Promedios-Inicio";
        }, []);