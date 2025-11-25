import React from 'react'
import { FaTrash } from "react-icons/fa";
import '../estilos/BotonEliminar.scss'

const BotonEliminar = ({handleEliminarClick}) => {
  return (
    <div>
      <button className='botonEliminar' onClick={handleEliminarClick}>
        <FaTrash />
      </button>
    </div>
  )
}

export default BotonEliminar
