import React from 'react'
import '../estilos/BotonAgregar.scss'
import { FaPlus } from "react-icons/fa";

const BotonAgregar = ({ handleAgregarClick }) => {
  return (
    <div>
      <button className='boton-agregar' onClick={handleAgregarClick}>
        <FaPlus />
      </button>
    </div>
  )
}

export default BotonAgregar
