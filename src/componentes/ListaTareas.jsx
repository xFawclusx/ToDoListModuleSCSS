import React from 'react'
import Formulario from './Formulario'
import Tarea from './Tarea'


const ListaTareas = ({tareas, agregarTarea, eliminarTarea, completarTarea}) => {
  return (
    <div className="contenedorTareas">
          <Formulario agregarTarea={agregarTarea} />
          {tareas.length === 0 ? (
            <p>No hay tareas agregadas</p>
          ) : (
            tareas.map((tarea, index) => (
            <Tarea key={index} texto={tarea} index={index} eliminarTarea={eliminarTarea} completarTarea={completarTarea} />
          ))
          )}
      </div>
  )
}

export default ListaTareas
