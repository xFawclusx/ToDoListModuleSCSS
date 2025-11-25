import React from 'react'
import TextoTarea from './TextoTarea'
import BotonEliminar from './BotonEliminar'
import '../estilos/Tarea.scss'
import { FiCopy, FiShare2 } from "react-icons/fi";

// Asumo que la prop "texto" es en realidad el objeto tarea completo
const Tarea = ({texto, index, eliminarTarea, completarTarea}) => {
  
  const handleEliminarClick = () => {
    eliminarTarea(index);
  }

  const handleCheckboxChange = () => {
    completarTarea(index);
  }

  const handleCopy = () => {
    // CORREGIDO: Usamos 'texto.texto' en lugar de 'Tarea.texto'
    // El "|| texto" es por seguridad si acaso el prop fuera solo un string
    const contenido = texto.texto || texto; 
    navigator.clipboard.writeText(contenido);
    alert("Copiado");
  }

  const handleShare = async () => {
    // CORREGIDO: Definimos el contenido correctamente usando la prop 'texto'
    const contenido = texto.texto || texto;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mi Tarea',
          text: contenido,
        });
      } catch (error) {
        console.log('Error al compartir', error);
      }
    } else {
      alert("Tu navegador no soporta la función nativa de compartir");
    }
  }

  return (
    <div className={`tarea${texto.completada ? ' tarea-completada' : ''}`}>
      <TextoTarea texto={texto} handleCheckboxChange={handleCheckboxChange} />
      
      {/* CORREGIDO: Quitamos 'styles.' porque es un import SCSS normal */}
      <div className="botonesGrupo">
        
        <button onClick={handleCopy} className="botonIcono" title="Copiar">
          <FiCopy />
        </button>

        <button onClick={handleShare} className="botonIcono" title="Compartir">
          <FiShare2 />
        </button>

        <BotonEliminar handleEliminarClick={handleEliminarClick} />
      </div>
      
    </div>
  )
}

export default Tarea